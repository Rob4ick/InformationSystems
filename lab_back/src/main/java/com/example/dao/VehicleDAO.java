package com.example.dao;

import com.example.model.FuelType;
import com.example.model.Vehicle;
import com.example.model.VehicleType;
import lombok.extern.slf4j.Slf4j;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;

import java.util.Arrays;
import java.util.List;

@Slf4j
@Repository
public class VehicleDAO extends AbstractHibernateDAO{
    public VehicleDAO() {
        super(Vehicle.class);
    }

    public int countVehicleWithLowFuelConsumption(float fuelConsumption) {
        Session session = sessionFactory.openSession();
        String sql = "SELECT count_vehicles_with_low_fuel_consumption(:maxFuelConsumption)";
        return session.createQuery(sql, Integer.class)
                .setParameter("maxFuelConsumption", fuelConsumption)
                .uniqueResult();
    }

    public List<Vehicle> getVehiclesWithHighFuelConsumption(float fuelConsumption) {
        Session session = sessionFactory.openSession();
        String sql = "SELECT * FROM get_vehicles_with_high_fuel_consumption(:fuelConsumption)";

        return session.createNativeQuery(sql, Vehicle.class)
                .setParameter("fuelConsumption", fuelConsumption)
                .getResultList();
    }

    public List<FuelType> getUniqueFuelTypes() {
        Session session = sessionFactory.openSession();

        String sql = "SELECT get_unique_fuel_types()";
        String result = session.createNativeQuery(sql, String.class)
                .uniqueResult()
                .replace("{", "")
                .replace("}", "");

        log.info(result);

        return Arrays.stream(result.split(","))
                .toList()
                .stream()
                .map(FuelType::valueOf)
                .toList();
    }

    public List<Vehicle> getVehiclesByType(VehicleType type) {
        Session session = sessionFactory.openSession();
        String sql = "SELECT * FROM find_vehicles_by_type(:type)";

        return session.createNativeQuery(sql, Vehicle.class)
                .setParameter("type", type.name())
                .getResultList();
    }

    public boolean resetVehicleDistanceTravelled(int id) {
        Session session = sessionFactory.openSession();
        String sql = "SELECT reset_vehicle_mileage(:id)";
        return session.createQuery(sql, Boolean.class)
                .setParameter("id", id)
                .uniqueResult();
    }
}
