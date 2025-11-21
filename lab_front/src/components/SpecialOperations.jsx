import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SpecialOperations.css';
import API_CONFIG from "../config/api";

const SpecialOperations = () => {
    const navigate = useNavigate();

    const [countFuelValue, setCountFuelValue] = useState('');
    const [countResult, setCountResult] = useState(null);
    const [countLoading, setCountLoading] = useState(false);

    const [greaterFuelValue, setGreaterFuelValue] = useState('');
    const [greaterVehicles, setGreaterVehicles] = useState([]);
    const [greaterLoading, setGreaterLoading] = useState(false);
    const [greaterResult, setGreaterResult] = useState(null);

    const [uniqueFuelTypes, setUniqueFuelTypes] = useState([]);
    const [uniqueLoading, setUniqueLoading] = useState(false);
    const [uniqueResult, setUniqueResult] = useState(null);

    const [vehicleType, setVehicleType] = useState('HELICOPTER');
    const [typeVehicles, setTypeVehicles] = useState([]);
    const [typeLoading, setTypeLoading] = useState(false);
    const [typeResult, setTypeResult] = useState(null);

    const [resetId, setResetId] = useState('');
    const [resetResult, setResetResult] = useState(null);
    const [resetLoading, setResetLoading] = useState(false);

    const handleCountLessThan = async () => {
        if (!countFuelValue) {
            alert('Пожалуйста, введите значение fuelConsumption');
            return;
        }

        setCountLoading(true);
        setCountResult(null);

        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VEHICLE}/special/countLessThan?fuelConsumption=${countFuelValue}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Ошибка при подсчете');
            }

            const result = await response.json();
            setCountResult({
                success: true,
                message: `Количество объектов: ${result || 0}`
            });
            setCountFuelValue('');
        } catch (err) {
            setCountResult({
                success: false,
                message: err.message
            });
        } finally {
            setCountLoading(false);
        }
    };

    const handleGetGreaterThan = async () => {
        if (!greaterFuelValue) {
            alert('Пожалуйста, введите значение fuelConsumption');
            return;
        }

        setGreaterLoading(true);
        setGreaterResult(null);
        setGreaterVehicles([]);

        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VEHICLE}/special/greaterThan?fuelConsumption=${greaterFuelValue}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Ошибка при получении данных');
            }

            const result = await response.json();
            const vehicles = result.content || result;
            setGreaterVehicles(Array.isArray(vehicles) ? vehicles : []);
            setGreaterResult({
                success: true,
                message: `Найдено объектов: ${Array.isArray(vehicles) ? vehicles.length : 0}`
            });
            setGreaterFuelValue('');
        } catch (err) {
            setGreaterResult({
                success: false,
                message: err.message
            });
            setGreaterVehicles([]);
        } finally {
            setGreaterLoading(false);
        }
    };

    const handleGetUniqueFuelTypes = async () => {
        setUniqueLoading(true);
        setUniqueResult(null);
        setUniqueFuelTypes([]);

        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VEHICLE}/special/uniqueFuelTypes`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Ошибка при получении данных');
            }

            const result = await response.json();
            const types = result.types || result;
            setUniqueFuelTypes(Array.isArray(types) ? types : []);
            setUniqueResult({
                success: true,
                message: `Найдено уникальных типов топлива: ${Array.isArray(types) ? types.length : 0}`
            });
        } catch (err) {
            setUniqueResult({
                success: false,
                message: err.message
            });
            setUniqueFuelTypes([]);
        } finally {
            setUniqueLoading(false);
        }
    };

    const handleFindByType = async () => {
        if (!vehicleType) {
            alert('Пожалуйста, выберите тип транспортного средства');
            return;
        }

        setTypeLoading(true);
        setTypeResult(null);
        setTypeVehicles([]);

        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VEHICLE}/special/byType?type=${vehicleType}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Ошибка при получении данных');
            }

            const result = await response.json();
            const vehicles = result.content || result;
            setTypeVehicles(Array.isArray(vehicles) ? vehicles : []);
            setTypeResult({
                success: true,
                message: `Найдено объектов: ${Array.isArray(vehicles) ? vehicles.length : 0}`
            });
        } catch (err) {
            setTypeResult({
                success: false,
                message: err.message
            });
            setTypeVehicles([]);
        } finally {
            setTypeLoading(false);
        }
    };

    const handleResetDistance = async () => {
        if (!resetId) {
            alert('Пожалуйста, введите ID транспортного средства');
            return;
        }

        setResetLoading(true);
        setResetResult(null);

        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VEHICLE}/special/resetDistance/${resetId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Ошибка при сбросе пробега');
            }

            const result = await response.json();
            if (result) {
                setResetResult({
                    success: true,
                    message: `Пробег транспортного средства с ID ${result.id || resetId} успешно сброшен до нуля`
                });
            } else {
                setResetResult({
                    success: false,
                    message: `Транспортного средства с ID ${result.id || resetId} не существует`
                });
            }
            setResetId('');
        } catch (err) {
            setResetResult({
                success: false,
                message: err.message
            });
        } finally {
            setResetLoading(false);
        }
    };

    return (
        <div className="special-operations-container">
            <div className="operations-header">
                <h1>Специальные операции</h1>
                <button className="btn btn-back" onClick={() => navigate('/')}>
                    ← Вернуться к коллекции
                </button>
            </div>

            <div className="operations-grid">
                <div className="operation-card">
                    <h2>1. Подсчет объектов по fuelConsumption</h2>
                    <p>Вернуть количество объектов, значение поля fuelConsumption которых меньше заданного</p>
                    <div className="operation-form">
                        <input
                            type="number"
                            placeholder="Введите значение fuelConsumption"
                            value={countFuelValue}
                            onChange={(e) => setCountFuelValue(e.target.value)}
                            className="form-input"
                            step="0.01"
                            min="0"
                        />
                        <button
                            className="btn btn-primary"
                            onClick={handleCountLessThan}
                            disabled={countLoading}
                        >
                            {countLoading ? 'Подсчет...' : 'Подсчитать'}
                        </button>
                    </div>
                    {countResult && (
                        <div className={`result ${countResult.success ? 'success' : 'error'}`}>
                            {countResult.message}
                        </div>
                    )}
                </div>

                <div className="operation-card">
                    <h2>2. Массив объектов по fuelConsumption</h2>
                    <p>Вернуть массив объектов, значение поля fuelConsumption которых больше заданного</p>
                    <div className="operation-form">
                        <input
                            type="number"
                            placeholder="Введите значение fuelConsumption"
                            value={greaterFuelValue}
                            onChange={(e) => setGreaterFuelValue(e.target.value)}
                            className="form-input"
                            step="0.01"
                            min="0"
                        />
                        <button
                            className="btn btn-primary"
                            onClick={handleGetGreaterThan}
                            disabled={greaterLoading}
                        >
                            {greaterLoading ? 'Поиск...' : 'Найти'}
                        </button>
                    </div>
                    {greaterResult && (
                        <div className={`result ${greaterResult.success ? 'success' : 'error'}`}>
                            {greaterResult.message}
                        </div>
                    )}
                    {greaterVehicles.length > 0 && (
                        <div className="vehicle-list">
                            {greaterVehicles.map(vehicle => (
                                <div key={vehicle.id} className="vehicle-item">
                                    <strong>id {vehicle.id}:</strong> {vehicle.name} - {vehicle.fuelConsumption} л/100км
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="operation-card">
                    <h2>3. Уникальные типы топлива</h2>
                    <p>Вернуть массив уникальных значений поля fuelType по всем объектам</p>
                    <div className="operation-form">
                        <button
                            className="btn btn-primary"
                            onClick={handleGetUniqueFuelTypes}
                            disabled={uniqueLoading}
                        >
                            {uniqueLoading ? 'Поиск...' : 'Получить типы'}
                        </button>
                    </div>
                    {uniqueResult && (
                        <div className={`result ${uniqueResult.success ? 'success' : 'error'}`}>
                            {uniqueResult.message}
                        </div>
                    )}
                    {uniqueFuelTypes.length > 0 && (
                        <div className="unique-list">
                            {uniqueFuelTypes.map((type, index) => (
                                <div key={index} className="unique-item">
                                    {type}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="operation-card">
                    <h2>4. Поиск по типу транспортного средства</h2>
                    <p>Найти все транспортные средства заданного типа</p>
                    <div className="operation-form">
                        <select
                            value={vehicleType}
                            onChange={(e) => setVehicleType(e.target.value)}
                            className="form-input"
                        >
                            <option value="HELICOPTER">Вертолет</option>
                            <option value="SHIP">Корабль</option>
                            <option value="MOTORCYCLE">Мотоцикл</option>
                            <option value="CHOPPER">Чоппер</option>
                            <option value="SPACESHIP">Космический корабль</option>
                        </select>
                        <button
                            className="btn btn-primary"
                            onClick={handleFindByType}
                            disabled={typeLoading}
                        >
                            {typeLoading ? 'Поиск...' : 'Найти'}
                        </button>
                    </div>
                    {typeResult && (
                        <div className={`result ${typeResult.success ? 'success' : 'error'}`}>
                            {typeResult.message}
                        </div>
                    )}
                    {typeVehicles.length > 0 && (
                        <div className="vehicle-list">
                            {typeVehicles.map(vehicle => (
                                <div key={vehicle.id} className="vehicle-item">
                                    <strong>id {vehicle.id}: </strong> {vehicle.name} - {vehicle.type}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="operation-card">
                    <h2>5. Сброс пробега до нуля</h2>
                    <p>"Скрутить" счётчик пробега транспортного средства с заданным id до нуля</p>
                    <div className="operation-form">
                        <input
                            type="number"
                            placeholder="Введите ID транспортного средства"
                            value={resetId}
                            onChange={(e) => setResetId(e.target.value)}
                            className="form-input"
                            min="1"
                        />
                        <button
                            className="btn btn-danger"
                            onClick={handleResetDistance}
                            disabled={resetLoading}
                        >
                            {resetLoading ? 'Сброс...' : 'Сбросить пробег'}
                        </button>
                    </div>
                    {resetResult && (
                        <div className={`result ${resetResult.success ? 'success' : 'error'}`}>
                            {resetResult.message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SpecialOperations;
