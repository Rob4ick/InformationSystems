package com.example.model;

import com.example.dto.ImportFileDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@AllArgsConstructor
@RequiredArgsConstructor
public class ImportFile {
    private Long id;
    private String name;
    private ImportStatus status;
    private long importedCount;

    public ImportFileDTO toDTO() {
        return new ImportFileDTO(id, name, status, importedCount);
    }
}
