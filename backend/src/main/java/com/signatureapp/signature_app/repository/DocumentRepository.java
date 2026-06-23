package com.signatureapp.signature_app.repository;

import com.signatureapp.signature_app.model.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByUploadedById(Long userId);
}