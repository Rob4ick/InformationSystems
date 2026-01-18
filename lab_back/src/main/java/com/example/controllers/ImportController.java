package com.example.controllers;

import com.example.dto.ImportFileDTO;
import com.example.model.ImportFile;
import com.example.services.ImportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/files")
public class ImportController {
    private final ImportService importService;

    @PostMapping("/import")
    public ResponseEntity<Void> importVehicle(@RequestParam("file") MultipartFile file){
        importService.importVehicles(file);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/search_files")
    public ResponseEntity<List<ImportFileDTO>> importHistory() {
        return new ResponseEntity<>(importService.getImportFiles()
                .stream()
                .map(ImportFile::toDTO)
                .toList(),
                HttpStatus.OK);
    }
}
