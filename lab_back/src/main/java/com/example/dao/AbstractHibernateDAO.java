package com.example.dao;

import lombok.RequiredArgsConstructor;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@RequiredArgsConstructor
public abstract class AbstractHibernateDAO<T> {
    private final Class<T> clazz;
    @Autowired
    protected SessionFactory sessionFactory;

    public List<T> findAll() {
        Session session = sessionFactory.getCurrentSession();
        return session.createQuery("from " + clazz.getName(), clazz).list();
    }

    public T create(final T entity) {
        Session session = sessionFactory.getCurrentSession();
        session.save(entity);
        return entity;
    }

    public T getById(final long id) {
        Session session = sessionFactory.getCurrentSession();
        return (T) session.get(clazz, id);
    }


    public T update(final T entity) {
        Session session = sessionFactory.getCurrentSession();
        session.update(entity);
        return entity;
    }

    public void deleteById(final long id) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder query = new StringBuilder("delete from " + clazz.getName() + " where id=" + id);
        session.createQuery(query.toString()).executeUpdate();
    }

    public void saveAll(List<T> entities) {
        Session session = sessionFactory.getCurrentSession();

        for (T entity : entities) {
            session.save(entity);
        }
    }
}

