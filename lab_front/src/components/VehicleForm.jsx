import React, { useState, useEffect } from 'react';
import './VehicleForm.css';

const VehicleForm = ({ vehicle, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        coordinates: { x: null, y: null },
        type: 'HELICOPTER',
        enginePower: null,
        numberOfWheels: null,
        capacity: null,
        distanceTravelled: null,
        fuelConsumption: null,
        fuelType: 'GASOLINE',
        registrationNumber: ''
    });

    const [errors, setErrors] = useState({});


    useEffect(() => {
        if (vehicle) {
            setFormData({
                name: vehicle.name || '',
                coordinates: vehicle.coordinates || { x: 0, y: 0 },
                type: vehicle.type || 'HELICOPTER',
                enginePower: vehicle.enginePower || 0,
                numberOfWheels: vehicle.numberOfWheels || 0,
                capacity: vehicle.capacity || null,
                distanceTravelled: vehicle.distanceTravelled || 0,
                fuelConsumption: vehicle.fuelConsumption || 0,
                fuelType: vehicle.fuelType || 'GASOLINE',
                registrationNumber: vehicle.registrationNumber || ''
            });
        }
    }, [vehicle]);

    const validateField = (name, value) => {
        const newErrors = { ...errors };

        switch (name) {
            case 'name':
                if (!value || value.trim() === '') {
                    newErrors.name = 'Название не может быть пустым';
                } else {
                    delete newErrors.name;
                }
                break;

            case 'coordinates.x':
                if (value <= -934) {
                    newErrors['coordinates.x'] = 'X должен быть больше -934';
                } else {
                    delete newErrors['coordinates.x'];
                }
                break;

            case 'coordinates.y':
                if (value > 149) {
                    newErrors['coordinates.y'] = 'Y должен быть не больше 149';
                } else {
                    delete newErrors['coordinates.y'];
                }
                break;

            case 'enginePower':
                if (value <= 0) {
                    newErrors.enginePower = 'Мощность двигателя должна быть больше 0';
                } else {
                    delete newErrors.enginePower;
                }
                break;

            case 'numberOfWheels':
                if (value <= 0) {
                    newErrors.numberOfWheels = 'Количество колес должно быть больше 0';
                } else {
                    delete newErrors.numberOfWheels;
                }
                break;

            case 'capacity':
                if (value !== null && value <= 0) {
                    newErrors.capacity = 'Вместимость должна быть больше 0';
                } else {
                    delete newErrors.capacity;
                }
                break;

            case 'distanceTravelled':
                if (value <= 0) {
                    newErrors.distanceTravelled = 'Пройденное расстояние должно быть больше 0';
                } else {
                    delete newErrors.distanceTravelled;
                }
                break;

            case 'fuelConsumption':
                if (value <= 0) {
                    newErrors.fuelConsumption = 'Расход топлива должен быть больше 0';
                } else {
                    delete newErrors.fuelConsumption;
                }
                break;

            case 'registrationNumber':
                if (!value || value.trim() === '') {
                    newErrors.registrationNumber = 'Номер регистрации не может быть пустым';
                } else {
                    const regPattern = /^[ABEKMHOPCTYX]\d{3}[ABEKMHOPCTYX]{2}\d{2,3}$/;
                    if (!regPattern.test(value.trim())) {
                        newErrors.registrationNumber = 'Номер должен быть в формате: А123ВС45 или А123ВС123';
                    } else {
                        delete newErrors.registrationNumber;
                    }
                }
                break;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        let newValue = value;

        if (type === 'number') {
            newValue = parseFloat(value) || 0;
        }

        if (name.startsWith('coordinates.')) {
            const coordField = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                coordinates: {
                    ...prev.coordinates,
                    [coordField]: newValue
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: newValue
            }));
        }

        validateField(name, newValue);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const allValid = Object.keys(formData).every(key => {
            if (key === 'coordinates') {
                return validateField('coordinates.x', formData.coordinates.x) &&
                    validateField('coordinates.y', formData.coordinates.y);
            }
            return validateField(key, formData[key]);
        });

        if (allValid && Object.keys(errors).length === 0) {
            onSubmit(formData);
        }
    };

    const vehicleTypes = [
        { value: 'HELICOPTER', label: 'Вертолет' },
        { value: 'SHIP', label: 'Корабль' },
        { value: 'MOTORCYCLE', label: 'Мотоцикл' },
        { value: 'CHOPPER', label: 'Чоппер' },
        { value: 'SPACESHIP', label: 'Космический корабль' }
    ];

    const fuelTypes = [
        { value: 'GASOLINE', label: 'Бензин' },
        { value: 'KEROSENE', label: 'Керосин' },
        { value: 'ELECTRICITY', label: 'Электричество' },
        { value: 'NUCLEAR', label: 'Ядерное топливо' }
    ];

    return (
        <div className="vehicle-form-overlay">
            <div className="vehicle-form">
                <h2>{vehicle ? 'Редактировать транспортное средство' : 'Добавить транспортное средство'}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Название *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={errors.name ? 'error' : ''}
                            required
                        />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="coordinates.x">Координата X *</label>
                            <input
                                type="number"
                                id="coordinates.x"
                                name="coordinates.x"
                                value={formData.coordinates.x}
                                onChange={handleChange}
                                className={errors['coordinates.x'] ? 'error' : ''}
                                step="0.01"
                                required
                            />
                            {errors['coordinates.x'] && <span className="error-text">{errors['coordinates.x']}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="coordinates.y">Координата Y *</label>
                            <input
                                type="number"
                                id="coordinates.y"
                                name="coordinates.y"
                                value={formData.coordinates.y}
                                onChange={handleChange}
                                className={errors['coordinates.y'] ? 'error' : ''}
                                required
                            />
                            {errors['coordinates.y'] && <span className="error-text">{errors['coordinates.y']}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="type">Тип транспортного средства *</label>
                        <select
                            id="type"
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            required
                        >
                            {vehicleTypes.map(type => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="enginePower">Мощность двигателя *</label>
                            <input
                                type="number"
                                id="enginePower"
                                name="enginePower"
                                value={formData.enginePower}
                                onChange={handleChange}
                                className={errors.enginePower ? 'error' : ''}
                                step="0.01"
                                min="0.01"
                                required
                            />
                            {errors.enginePower && <span className="error-text">{errors.enginePower}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="numberOfWheels">Количество колес *</label>
                            <input
                                type="number"
                                id="numberOfWheels"
                                name="numberOfWheels"
                                value={formData.numberOfWheels}
                                onChange={handleChange}
                                className={errors.numberOfWheels ? 'error' : ''}
                                min="1"
                                required
                            />
                            {errors.numberOfWheels && <span className="error-text">{errors.numberOfWheels}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="capacity">Вместимость (опционально)</label>
                        <input
                            type="number"
                            id="capacity"
                            name="capacity"
                            value={formData.capacity || ''}
                            onChange={handleChange}
                            className={errors.capacity ? 'error' : ''}
                            step="0.01"
                            min="0.01"
                        />
                        {errors.capacity && <span className="error-text">{errors.capacity}</span>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="distanceTravelled">Пройденное расстояние *</label>
                            <input
                                type="number"
                                id="distanceTravelled"
                                name="distanceTravelled"
                                value={formData.distanceTravelled}
                                onChange={handleChange}
                                className={errors.distanceTravelled ? 'error' : ''}
                                min="1"
                                required
                            />
                            {errors.distanceTravelled && <span className="error-text">{errors.distanceTravelled}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="fuelConsumption">Расход топлива *</label>
                            <input
                                type="number"
                                id="fuelConsumption"
                                name="fuelConsumption"
                                value={formData.fuelConsumption}
                                onChange={handleChange}
                                className={errors.fuelConsumption ? 'error' : ''}
                                step="0.01"
                                min="0.01"
                                required
                            />
                            {errors.fuelConsumption && <span className="error-text">{errors.fuelConsumption}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="fuelType">Тип топлива *</label>
                        <select
                            id="fuelType"
                            name="fuelType"
                            value={formData.fuelType}
                            onChange={handleChange}
                            required
                        >
                            {fuelTypes.map(type => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="registrationNumber">Номер регистрации *</label>
                        <input
                            type="text"
                            id="registrationNumber"
                            name="registrationNumber"
                            value={formData.registrationNumber}
                            onChange={handleChange}
                            className={errors.registrationNumber ? 'error' : ''}
                            placeholder="А123ВС45"
                            required
                        />
                        {errors.registrationNumber && <span className="error-text">{errors.registrationNumber}</span>}
                        <small style={{ color: 'var(--color-text-muted)', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                            Формат: А123ВС45 или А123ВС123
                        </small>
                    </div>

                    <div className="form-actions">
                        <button type="button" onClick={onCancel} className="btn btn-secondary">
                            Отмена
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {vehicle ? 'Сохранить изменения' : 'Создать'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default VehicleForm;