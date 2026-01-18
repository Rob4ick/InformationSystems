    CREATE TABLE Vehicle (
                         id SERIAL PRIMARY KEY,
                         name VARCHAR(255) NOT NULL CHECK (name <> ''),
                         x DOUBLE PRECISION NOT NULL CHECK (x > -934),
                         y INTEGER NOT NULL CHECK (y <= 149),
                         creation_date DATE NOT NULL DEFAULT CURRENT_DATE,
                         type VARCHAR(50) NOT NULL,
                         engine_power DOUBLE PRECISION NOT NULL CHECK (engine_power > 0),
                         number_of_wheels INTEGER NOT NULL CHECK (number_of_wheels > 0),
                         capacity DOUBLE PRECISION CHECK (capacity IS NULL OR capacity > 0),
                         distance_travelled BIGINT NOT NULL CHECK (distance_travelled >= 0),
                         fuel_consumption REAL NOT NULL CHECK (fuel_consumption > 0),
                         registration_number VARCHAR(10),
                         fuel_type VARCHAR(50) NOT NULL
);

CREATE TABLE Importfile (
                        id BIGSERIAL PRIMARY KEY,
                        name VARCHAR(255) NOT NULL,
                        status VARCHAR(255) NOT NULL,
                        imported_count BIGINT
);

CREATE OR REPLACE FUNCTION count_vehicles_with_low_fuel_consumption(max_consumption REAL)
    RETURNS INTEGER AS $$
BEGIN
    RETURN (
        SELECT COUNT(*)
        FROM Vehicle
        WHERE fuel_consumption < max_consumption
    );
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_vehicles_with_high_fuel_consumption(min_consumption REAL)
    RETURNS TABLE(
                     id BIGINT,
                     name VARCHAR(255),
                     x DOUBLE PRECISION,
                     y INTEGER,
                     creation_date DATE,
                     type VARCHAR(50),
                     engine_power DOUBLE PRECISION,
                     number_of_wheels INTEGER,
                     capacity DOUBLE PRECISION,
                     distance_travelled BIGINT,
                     fuel_consumption REAL,
                     registration_number VARCHAR(10),
                     fuel_type VARCHAR(50)
                 ) AS $$
BEGIN
    RETURN QUERY
        SELECT
            v.id,
            v.name,
            v.x,
            v.y,
            v.creation_date,
            v.type,
            v.engine_power,
            v.number_of_wheels,
            v.capacity,
            v.distance_travelled,
            v.fuel_consumption,
            v.registration_number,
            v.fuel_type
        FROM Vehicle v
        WHERE v.fuel_consumption > min_consumption
        ORDER BY v.fuel_consumption DESC;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_unique_fuel_types()
    RETURNS TEXT[] AS $$
DECLARE
    unique_types TEXT[];
BEGIN
    SELECT ARRAY_AGG(DISTINCT fuel_type)
    INTO unique_types
    FROM Vehicle
    WHERE fuel_type IS NOT NULL AND fuel_type <> '';

    RETURN COALESCE(unique_types, ARRAY[]::TEXT[]);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION find_vehicles_by_type(vehicle_type_search VARCHAR(50))
    RETURNS TABLE(
                     id BIGINT,
                     name VARCHAR(255),
                     x DOUBLE PRECISION,
                     y INTEGER,
                     creation_date DATE,
                     type VARCHAR(50),
                     engine_power DOUBLE PRECISION,
                     number_of_wheels INTEGER,
                     capacity DOUBLE PRECISION,
                     distance_travelled BIGINT,
                     fuel_consumption REAL,
                     registration_number VARCHAR(50),
                     fuel_type VARCHAR(50)
                 ) AS $$
BEGIN
    RETURN QUERY
        SELECT
            v.id,
            v.name,
            v.x,
            v.y,
            v.creation_date,
            v.type,
            v.engine_power,
            v.number_of_wheels,
            v.capacity,
            v.distance_travelled,
            v.fuel_consumption,
            v.registration_number,
            v.fuel_type
        FROM Vehicle v
        WHERE v.type = vehicle_type_search
        ORDER BY v.name;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION reset_vehicle_mileage(vehicle_id INTEGER)
    RETURNS BOOLEAN AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Vehicle WHERE id = vehicle_id) THEN
        RETURN FALSE;
    END IF;

    UPDATE Vehicle
    SET distance_travelled = 0
    WHERE id = vehicle_id;

    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;
