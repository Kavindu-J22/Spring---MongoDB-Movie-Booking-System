package com.moviebooking.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
public class CloudinaryService {

    @Autowired
    private Cloudinary cloudinary;

    @Value("${cloudinary.upload-preset}")
    private String uploadPreset;

    public String uploadImage(MultipartFile file) throws IOException {
        Map<String, Object> uploadResult = cloudinary.uploader().upload(file.getBytes(),
                ObjectUtils.asMap(
                        "upload_preset", uploadPreset,
                        "resource_type", "image"
                ));
        return uploadResult.get("secure_url").toString();
    }

    public void deleteImage(String publicId) throws IOException {
        cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
    }

    public String extractPublicIdFromUrl(String imageUrl) {
        if (imageUrl == null || imageUrl.isEmpty()) {
            return null;
        }
        
        // Extract public ID from Cloudinary URL
        // URL format: https://res.cloudinary.com/cloud-name/image/upload/v1234567890/public-id.jpg
        String[] parts = imageUrl.split("/");
        if (parts.length >= 2) {
            String lastPart = parts[parts.length - 1];
            // Remove file extension
            return lastPart.substring(0, lastPart.lastIndexOf('.'));
        }
        return null;
    }
}
