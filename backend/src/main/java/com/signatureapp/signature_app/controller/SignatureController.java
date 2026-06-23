package com.signatureapp.signature_app.controller;

import com.signatureapp.signature_app.model.Document;
import com.signatureapp.signature_app.repository.DocumentRepository;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.graphics.image.PDImageXObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/signature")
@CrossOrigin(origins = "http://localhost:3000")
public class SignatureController {

    private final String UPLOAD_DIR = System.getProperty("user.home") + "/uploads/";

    @Autowired
    private DocumentRepository documentRepository;

    @PostMapping("/place")
    public ResponseEntity<Map<String, String>> placeSignature(
            @RequestBody Map<String, Object> request) {

        Map<String, String> response = new HashMap<>();
        try {
            Long documentId = Long.valueOf(request.get("documentId").toString());
            String signatureBase64 = (String) request.get("signatureImage");

            Document doc = documentRepository.findById(documentId)
                    .orElseThrow(() -> new RuntimeException("Document not found"));

            File originalFile = new File(UPLOAD_DIR + doc.getFileName());

            String base64Data = signatureBase64.substring(signatureBase64.indexOf(",") + 1);
            byte[] signatureBytes = Base64.getDecoder().decode(base64Data);

            PDDocument pdf = PDDocument.load(originalFile);
            int totalPages = pdf.getNumberOfPages();

            int pageNumber = request.containsKey("page")
                    ? Integer.parseInt(request.get("page").toString())
                    : totalPages - 1;

            PDPage page = pdf.getPage(pageNumber);

            float sigWidth = 150;
            float sigHeight = 60;
            float marginBottom = 120;
            float marginLeft = 80;

            float x = request.containsKey("x")
                    ? Float.parseFloat(request.get("x").toString())
                    : marginLeft;

            float y = request.containsKey("y")
                    ? Float.parseFloat(request.get("y").toString())
                    : marginBottom;

            PDImageXObject signatureImage = PDImageXObject.createFromByteArray(
                    pdf, signatureBytes, "signature");

            try (PDPageContentStream contentStream = new PDPageContentStream(
                    pdf, page, PDPageContentStream.AppendMode.APPEND, true, true)) {
                contentStream.drawImage(signatureImage, x, y, sigWidth, sigHeight);
            }

            String signedFileName = "signed_" + doc.getFileName();
            File signedFile = new File(UPLOAD_DIR + signedFileName);
            pdf.save(signedFile);
            pdf.close();

            doc.setSigned(true);
            doc.setSignedFileName(signedFileName);
            documentRepository.save(doc);

            response.put("message", "Signature placed successfully!");
            response.put("signedFileName", signedFileName);
            response.put("pageSigned", String.valueOf(pageNumber + 1));
            response.put("totalPages", String.valueOf(totalPages));
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("message", "Failed to place signature: " + e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }
}