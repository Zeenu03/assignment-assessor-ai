import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import process from 'process';
import { Buffer } from 'buffer';
import { extractText } from 'unpdf';
import { assessAssignment } from './services/assessmentService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'assignment-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Assignment Assessor API is running' });
});

// PDF upload and assessment endpoint
app.post('/api/assess/pdf', upload.single('pdf'), async (req, res) => {
  console.log('📄 PDF upload request received');
  
  try {
    if (!req.file) {
      console.error('❌ No PDF file in request');
      return res.status(400).json({ error: 'No PDF file uploaded' });
    }

    console.log('✅ PDF file received:', req.file.originalname, `(${req.file.size} bytes)`);

    const { rubric, studentName } = req.body;

    // Parse rubric from JSON string
    let parsedRubric;
    try {
      parsedRubric = JSON.parse(rubric);
      console.log('✅ Rubric parsed:', parsedRubric.name);
    } catch (e) {
      console.error('❌ Failed to parse rubric JSON:', e.message);
      return res.status(400).json({ error: 'Invalid rubric data' });
    }

    // Validation
    if (!parsedRubric || !parsedRubric.name || !parsedRubric.criteria || !Array.isArray(parsedRubric.criteria)) {
      console.error('❌ Invalid rubric structure');
      return res.status(400).json({ error: 'Invalid rubric data' });
    }

    if (!studentName || !studentName.trim()) {
      console.error('❌ Student name missing');
      return res.status(400).json({ error: 'Student name is required' });
    }

    console.log('🔍 Extracting text from PDF...');
    // Extract text from PDF using unpdf
    const pdfBuffer = fs.readFileSync(req.file.path);
    console.log('📄 PDF Buffer info:', {
      bufferLength: pdfBuffer.length,
      isBuffer: Buffer.isBuffer(pdfBuffer),
      firstBytes: pdfBuffer.slice(0, 10).toString('hex')
    });
    
    // Convert Buffer to Uint8Array for unpdf
    const pdfUint8Array = new Uint8Array(pdfBuffer);
    console.log('📄 Converted to Uint8Array:', {
      arrayLength: pdfUint8Array.length,
      isUint8Array: pdfUint8Array instanceof Uint8Array
    });
    
    const data = await extractText(pdfUint8Array);
    console.log('📄 Raw PDF extraction result:', data);
    console.log('📄 Data type and structure:', {
      dataType: typeof data,
      hasText: 'text' in data,
      textType: typeof data.text,
      textValue: data.text,
      dataKeys: Object.keys(data)
    });
    
    // Extract text properly based on unpdf return format
    let assignmentText = '';
    if (typeof data.text === 'string') {
      assignmentText = data.text;
    } else if (Array.isArray(data.text)) {
      assignmentText = data.text.join(' ');
    } else if (typeof data === 'string') {
      assignmentText = data;
    } else if (data.text) {
      assignmentText = String(data.text);
    } else {
      assignmentText = '';
    }
    
    // Ensure assignmentText is always a string
    assignmentText = String(assignmentText || '');
    
    const totalPages = data.pages || data.totalPages || 1;

    console.log(`✅ Extracted ${assignmentText.length} characters from ${totalPages} pages`);
    console.log('📄 Assignment text type:', typeof assignmentText);
    console.log('📄 PDF Content Preview (first 500 chars):');
    
    // Safe substring call
    if (typeof assignmentText === 'string' && assignmentText.length > 0) {
      console.log(assignmentText.substring(0, 500));
    } else {
      console.log('No text content to preview');
    }
    console.log('...');
    console.log('📄 PDF Metadata:', {
      pages: totalPages,
      file: req.file.originalname
    });

    if (!assignmentText || !assignmentText.trim()) {
      // Clean up file
      fs.unlinkSync(req.file.path);
      console.error('❌ No text could be extracted from PDF');
      return res.status(400).json({ error: 'Could not extract text from PDF' });
    }

    console.log('🤖 Starting AI assessment...');
    // Perform assessment
    const assessment = await assessAssignment(
      parsedRubric,
      studentName,
      assignmentText
    );

    console.log('✅ Assessment completed successfully');

    // Add file info to response
    assessment.uploadedFile = {
      originalName: req.file.originalname,
      size: req.file.size,
      pages: totalPages
    };

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);
    console.log('🗑️ Temporary file cleaned up');

    res.json(assessment);
  } catch (error) {
    console.error('❌ PDF assessment error:', error);
    console.error('Error stack:', error.stack);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      error: 'Failed to assess PDF assignment',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Main assessment endpoint (text-based)
app.post('/api/assess', async (req, res) => {
  try {
    const { rubric, studentName, assignmentText } = req.body;

    console.log('📥 Assessment request received');
    console.log('Student:', studentName);
    console.log('Rubric:', rubric?.name);
    console.log('Assignment length:', assignmentText?.length);

    // Validation
    if (!rubric || !rubric.name || !rubric.criteria || !Array.isArray(rubric.criteria)) {
      console.error('❌ Invalid rubric data');
      return res.status(400).json({ error: 'Invalid rubric data' });
    }

    if (!studentName || !studentName.trim()) {
      console.error('❌ Student name missing');
      return res.status(400).json({ error: 'Student name is required' });
    }

    if (!assignmentText || !assignmentText.trim()) {
      console.error('❌ Assignment text missing');
      return res.status(400).json({ error: 'Assignment text is required' });
    }

    console.log('✅ Validation passed, starting assessment...');

    // Perform assessment
    const assessment = await assessAssignment(
      rubric,
      studentName,
      assignmentText
    );

    console.log('✅ Assessment completed successfully');
    res.json(assessment);
  } catch (error) {
    console.error('❌ Assessment error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      error: 'Failed to assess assignment',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📝 Assignment Assessor API ready`);
  console.log(`🔗 API URL: http://localhost:${PORT}`);
});
