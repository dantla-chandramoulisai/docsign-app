package com.signatureapp.signature_app.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "documents")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;

    private String originalFileName;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User uploadedBy;

    @CreationTimestamp
    private LocalDateTime uploadDate;

    private boolean signed = false;

    private String signedFileName;
}