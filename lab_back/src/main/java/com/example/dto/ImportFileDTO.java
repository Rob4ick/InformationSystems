package com.example.dto;

import com.example.model.ImportFile;
import com.example.model.ImportStatus;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ImportFileDTO {
    private Long id;
    private String name;
    private ImportStatus status;
    private long importedCount;

    public ImportFile toImportFile() {
        return new ImportFile(id, name, status, importedCount);
    }
}
