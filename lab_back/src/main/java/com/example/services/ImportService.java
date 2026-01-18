package com.example.services;

import com.example.dao.ImportFileDAO;
import com.example.model.ImportFile;
import com.example.model.ImportStatus;
import com.example.model.Vehicle;
import com.example.model.exceptions.ValidationException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ImportService {
    private final ObjectMapper mapper;
    private final VehicleService vehicleService;
    private final ImportFileDAO importFileDAO;

    @Transactional(isolation = Isolation.SERIALIZABLE, noRollbackFor = {ValidationException.class, IOException.class})
    public void importVehicles(MultipartFile file) {
        ImportFile log = new ImportFile(0L, file.getOriginalFilename(), ImportStatus.SUCCESS, 0);
        try {
            List<Vehicle> vehicles = mapper.readValue(file.getInputStream(), new TypeReference<>() {
            });
            log.setImportedCount(vehicles.size());
            vehicleService.saveAll(vehicles);
            saveLog(log);
        } catch (ValidationException e) {
            log.setStatus(ImportStatus.FAILED);
            log.setImportedCount(0);
            saveLog(log);
            throw e;
        } catch (IOException e) {
            log.setStatus(ImportStatus.FAILED);
            log.setImportedCount(0);
            saveLog(log);
            throw new ValidationException("Ошибка чтения файла", e);
        }
    }

    @Transactional(isolation = Isolation.SERIALIZABLE, propagation = Propagation.REQUIRES_NEW)
    public void saveLog(ImportFile log) {
        importFileDAO.create(log);
    }

    @Transactional
    public List<ImportFile> getImportFiles() {
        return importFileDAO.findAll();
    }
}
