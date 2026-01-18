package com.example.dao;

import com.example.model.ImportFile;
import org.springframework.stereotype.Repository;

@Repository
public class ImportFileDAO extends AbstractHibernateDAO{
    public ImportFileDAO() {super(ImportFile.class);}
}
