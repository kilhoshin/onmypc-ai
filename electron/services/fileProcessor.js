const fs = require('fs');
const path = require('path');
const PDFParser = require('pdf2json');
const mammoth = require('mammoth');
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require('docx');

/**
 * Extract text from PDF file
 * @param {string} filePath - Path to PDF file
 * @returns {Promise<string>} - Extracted text
 */
async function extractTextFromPDF(filePath) {
  return new Promise((resolve, reject) => {
    try {
      const pdfParser = new PDFParser();

      pdfParser.on('pdfParser_dataError', (errData) => {
        console.error('PDF parsing error:', errData.parserError);
        reject(new Error('Failed to parse PDF: ' + errData.parserError));
      });

      pdfParser.on('pdfParser_dataReady', (pdfData) => {
        try {
          // Extract text from all pages with proper line breaks
          let text = '';

          if (pdfData.Pages) {
            for (const page of pdfData.Pages) {
              if (page.Texts) {
                // Sort texts by Y position (top to bottom), then X position (left to right)
                const sortedTexts = page.Texts.sort((a, b) => {
                  if (Math.abs(a.y - b.y) < 0.5) {
                    return a.x - b.x; // Same line, sort by X
                  }
                  return a.y - b.y; // Different lines, sort by Y
                });

                let lastY = -1;
                for (const textItem of sortedTexts) {
                  // Check if we need a line break (new line detected)
                  if (lastY >= 0 && Math.abs(textItem.y - lastY) > 0.5) {
                    text += '\n';
                  }
                  lastY = textItem.y;

                  if (textItem.R) {
                    for (const run of textItem.R) {
                      if (run.T) {
                        try {
                          // Decode URI component
                          const decoded = decodeURIComponent(run.T);
                          text += decoded;
                        } catch (e) {
                          // If decoding fails, use original text
                          text += run.T;
                        }
                      }
                    }
                    text += ' '; // Add space after each text block
                  }
                }
                text += '\n\n'; // Add double line break after each page
              }
            }
          }

          resolve(text.trim());
        } catch (error) {
          console.error('Error processing PDF data:', error);
          reject(new Error('Failed to process PDF data: ' + error.message));
        }
      });

      pdfParser.loadPDF(filePath);
    } catch (error) {
      console.error('Error extracting text from PDF:', error);
      reject(new Error('Failed to extract text from PDF: ' + error.message));
    }
  });
}

/**
 * Extract text from DOCX file (with basic structure preservation)
 * @param {string} filePath - Path to DOCX file
 * @returns {Promise<{text: string, structure: Array}>} - Extracted text and structure
 */
async function extractTextFromDOCX(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);

    // Extract with styling information
    const result = await mammoth.convertToHtml(dataBuffer, {
      styleMap: [
        "p[style-name='Heading 1'] => h1:fresh",
        "p[style-name='Heading 2'] => h2:fresh",
        "p[style-name='Heading 3'] => h3:fresh",
        "p[style-name='Title'] => h1:fresh"
      ]
    });

    // Also extract plain text
    const textResult = await mammoth.extractRawText(dataBuffer);

    return {
      text: textResult.value,
      html: result.value,
      messages: result.messages
    };
  } catch (error) {
    console.error('Error extracting text from DOCX:', error);
    throw new Error('Failed to extract text from DOCX: ' + error.message);
  }
}

/**
 * Parse HTML structure to identify paragraphs and headings
 * @param {string} html - HTML string
 * @returns {Array} - Array of content blocks
 */
function parseHTMLStructure(html) {
  const blocks = [];

  // Simple regex-based parsing (could be improved with a proper HTML parser)
  const regex = /<(h1|h2|h3|p)>(.*?)<\/\1>/g;
  let match;

  while ((match = regex.exec(html)) !== null) {
    blocks.push({
      type: match[1],
      content: match[2].replace(/<[^>]*>/g, '') // Strip inner tags
    });
  }

  return blocks;
}

/**
 * Create DOCX file from text with structure
 * @param {string} text - Text content
 * @param {Array} structure - Optional structure information
 * @param {string} outputPath - Output file path
 * @returns {Promise<string>} - Path to created file
 */
async function createDOCXFromText(text, structure = null, outputPath) {
  try {
    let children = [];

    if (structure && structure.length > 0) {
      // Create document with structure
      for (const block of structure) {
        const paragraphOptions = {};

        // Determine heading level
        if (block.type === 'h1') {
          paragraphOptions.heading = HeadingLevel.HEADING_1;
        } else if (block.type === 'h2') {
          paragraphOptions.heading = HeadingLevel.HEADING_2;
        } else if (block.type === 'h3') {
          paragraphOptions.heading = HeadingLevel.HEADING_3;
        }

        children.push(
          new Paragraph({
            ...paragraphOptions,
            children: [new TextRun(block.content)]
          })
        );
      }
    } else {
      // Create simple document from plain text
      const paragraphs = text.split('\n\n').filter(p => p.trim());

      for (const para of paragraphs) {
        // Split by single line breaks within paragraphs
        const lines = para.split('\n').filter(l => l.trim());

        if (lines.length > 0) {
          // Create paragraph with line breaks
          const textRuns = [];
          for (let i = 0; i < lines.length; i++) {
            textRuns.push(new TextRun(lines[i]));
            if (i < lines.length - 1) {
              textRuns.push(new TextRun({ text: '', break: 1 }));
            }
          }

          children.push(
            new Paragraph({
              children: textRuns
            })
          );
        }
      }
    }

    // Create document
    const doc = new Document({
      sections: [{
        properties: {},
        children: children
      }]
    });

    // Generate buffer
    const buffer = await Packer.toBuffer(doc);

    // Write to file
    fs.writeFileSync(outputPath, buffer);

    return outputPath;
  } catch (error) {
    console.error('Error creating DOCX file:', error);
    throw new Error('Failed to create DOCX file: ' + error.message);
  }
}

/**
 * Create DOCX file preserving original structure
 * @param {string} originalPath - Original DOCX file path
 * @param {string} translatedText - Translated text
 * @param {string} outputPath - Output file path
 * @returns {Promise<string>} - Path to created file
 */
async function createDOCXWithStructure(originalPath, translatedText, outputPath) {
  try {
    // Extract structure from original
    const original = await extractTextFromDOCX(originalPath);
    const structure = parseHTMLStructure(original.html);

    // Split translated text to match structure
    const translatedLines = translatedText.split('\n').filter(l => l.trim());

    // Map translated lines to structure blocks
    let lineIndex = 0;
    const mappedStructure = [];

    for (const block of structure) {
      if (lineIndex < translatedLines.length) {
        mappedStructure.push({
          type: block.type,
          content: translatedLines[lineIndex]
        });
        lineIndex++;
      }
    }

    // If there are remaining lines, add them as paragraphs
    while (lineIndex < translatedLines.length) {
      mappedStructure.push({
        type: 'p',
        content: translatedLines[lineIndex]
      });
      lineIndex++;
    }

    // Create DOCX with structure
    return await createDOCXFromText(translatedText, mappedStructure, outputPath);
  } catch (error) {
    console.error('Error creating DOCX with structure:', error);
    // Fallback to simple text-based DOCX
    return await createDOCXFromText(translatedText, null, outputPath);
  }
}

module.exports = {
  extractTextFromPDF,
  extractTextFromDOCX,
  parseHTMLStructure,
  createDOCXFromText,
  createDOCXWithStructure
};
