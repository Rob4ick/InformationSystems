package com.example.dao;

import lombok.RequiredArgsConstructor;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@RequiredArgsConstructor
public abstract class AbstractHibernateDAO<T> {
    private final Class<T> clazz;
    @Autowired
    protected SessionFactory sessionFactory;

    public List<T> findAll() {
        Session session = sessionFactory.openSession();
        return session.createQuery("from " + clazz.getName(), clazz).list();
    }

    public T create(final T entity) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();
        try {
            session.save(entity);
            transaction.commit();
        } catch (Exception e) {
            transaction.rollback();
            throw e;
        } finally {
            session.close();
        }
        return entity;
    }

    public T getById(final long id) {
        Session session = sessionFactory.openSession();
        return (T) session.get(clazz, id);
    }


    public T update(final T entity) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        try {
            session.update(entity);
            transaction.commit();
        } catch (Exception e) {
            transaction.rollback();
            throw e;
        } finally {
            session.close();
        }
        return entity;
    }

    public void deleteById(final long id) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();
        try {
            StringBuilder query = new StringBuilder("delete from " + clazz.getName() + " where id=" + id);
            session.createQuery(query.toString()).executeUpdate();
            transaction.commit();
        } catch (Exception e) {
            transaction.rollback();
            throw e;
        } finally {
            session.close();
        }
    }
}

