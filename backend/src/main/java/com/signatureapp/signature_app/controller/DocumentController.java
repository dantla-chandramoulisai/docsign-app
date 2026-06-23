package com.signatureapp.signature_app.controller;

import com.signatureapp.signature_app.model.Document;
import com.signatureapp.signature_app.model.User;
import com.signatureapp.signature_app.repository.DocumentRepository;
import com.signatureapp.signature_app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "http://localhost:3000")
public class DocumentController {

    private final String UPLOAD_DIR = System.getProperty("user.home") + "/uploads/";

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/upload")
    public ResponseEntity<Map<String, String>> uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "userId", required = false) Long userId) {
        Map<String, String> response = new HashMap<>();
        try {
            File uploadDir = new File(UPLOAD_DIR);
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }
            String fileName = System.currentTimeMillis()
                    + "_" + file.getOriginalFilename();
            File destFile = new File(UPLOAD_DIR + fileName);
            file.transferTo(destFile);

            Document doc = new Document();
            doc.setFileName(fileName);
            doc.setOriginalFileName(file.getOriginalFilename());
            doc.setSigned(false);

            if (userId != null) {
                User user = userRepository.findById(userId).orElse(null);
                doc.setUploadedBy(user);
            }

            documentRepository.save(doc);

            response.put("message", "File uploaded successfully!");
            response.put("fileName", fileName);
            response.put("documentId", String.valueOf(doc.getId()));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("message", "Upload failed: " + e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping
    public ResponseEntity<List<Document>> getAllDocuments() {
        List<Document> documents = documentRepository.findAll();
        return ResponseEntity.ok(documents);
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadDocument(@PathVariable Long id) {
        Document doc = documentRepository.findById(id).orElse(null);
        if (doc == null) {
            return ResponseEntity.notFound().build();
        }

        String fileToServe = doc.isSigned() && doc.getSignedFileName() != null
                ? doc.getSignedFileName()
                : doc.getFileName();

        File file = new File(UPLOAD_DIR + fileToServe);
        if (!file.exists()) {
            return ResponseEntity.notFound().build();
        }

        Resource resource = new FileSystemResource(file);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + fileToServe + "\"")
                .body(resource);
    }
}