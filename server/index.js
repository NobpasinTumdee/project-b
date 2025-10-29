const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const xlsx = require('xlsx');
const chokidar = require('chokidar');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const PORT = 4000;
const filePath = 'C:/Users/ACER/Documents/GitHub/project-b/server/data.xlsx'

// --- ฟังก์ชันสำหรับอ่าน Excel ---
const readExcelFile = () => {
  try {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(worksheet);
    return data;
  } catch (error) {
    console.error('Error reading Excel file:', error);
    return [];
  }
};

// --- ส่วนของ Socket.IO ---
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // ส่งข้อมูลชุดแรกไปให้
  socket.emit('excelData', readExcelFile());

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// --- ส่วนเฝ้าดูไฟล์ ---
const watcher = chokidar.watch(filePath, {
  persistent: true,
  ignoreInitial: true,
});

console.log(`Watching for changes on: ${filePath}`);

watcher.on('change', (path) => {
  console.log(`File ${path} has been changed.`);
  const newData = readExcelFile();
  io.emit('excelData', newData);
  console.log('Broadcasted new data to all clients.');
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});