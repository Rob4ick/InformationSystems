import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VehicleTable from './VehicleTable';
import VehicleForm from './VehicleForm';
import './VehicleList.css';
import API_CONFIG from "../config/api";

const VehicleList = () => {
    const navigate = useNavigate();
    const [vehicles, setVehicles] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [sortField, setSortField] = useState('id');
    const [sortOrder, setSortOrder] = useState('asc');
    const [filters, setFilters] = useState({
        id: '',
        name: '',
        coordX: '',
        coordY: '',
        creationDate: '',
        type: '',
        enginePower: '',
        numberOfWheels: '',
        capacity: '',
        distanceTravelled: '',
        fuelConsumption: '',
        fuelType: ''
    });
    const [searchId, setSearchId] = useState('');
    const [foundVehicle, setFoundVehicle] = useState(null);

    const handleSort = (field) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    const fetchVehicles = async (page = 1) => {
        try {
            setLoading(true);
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VEHICLE}`, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Ошибка при загрузке транспортных средств');
            }

            const data = await response.json();

            setVehicles(data);
        } catch (err) {
            if (err instanceof TypeError) {
                setError('Сервер недоступен. Проверьте соединение или попробуйте позже.');
            } else {
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVehicles(currentPage);
    }, [currentPage, itemsPerPage]);

    useEffect(() => {
        const eventSource = new EventSource(`${API_CONFIG.BASE_URL}/stream/events`);

        eventSource.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                console.log("Received SSE update:", data);
                setVehicles(data);
            } catch (error) {
                console.error("Error parsing SSE data:", error);
            }
        };

        eventSource.onerror = (error) => {
            console.error("SSE error:", error);
        };

        eventSource.addEventListener('vehicles-update', (event) => {
            try {
                const data = JSON.parse(event.data);
                console.log("Received vehicles-update:", data);
                setVehicles(data);
            } catch (error) {
                console.error("Error parsing vehicles-update:", error);
            }
        });

        return () => {
            eventSource.close();
        };
    }, []);

    // useEffect(() => {
    //     const eventSource = new EventSource(`${API_CONFIG.BASE_URL}/stream/events`);
    //
    //     eventSource.onerror = (error) => {
    //         console.error("SSE error:", error);
    //         eventSource.close();
    //     };
    //
    //     return () => {
    //         eventSource.close();
    //     };
    // }, []);

    const handleFilterChange = (field, value) => {
        setFilters(prev => ({
            ...prev,
            [field]: value
        }));
        setCurrentPage(1);
    };

    const formatDateForFilter = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    };

    const getVehicleTypeLabel = (type) => {
        const types = {
            'HELICOPTER': 'Вертолет',
            'SHIP': 'Корабль',
            'MOTORCYCLE': 'Мотоцикл',
            'CHOPPER': 'Чоппер',
            'SPACESHIP': 'Космический корабль'
        };
        return types[type] || type;
    };

    const getFuelTypeLabel = (type) => {
        const types = {
            'GASOLINE': 'Бензин',
            'KEROSENE': 'Керосин',
            'ELECTRICITY': 'Электричество',
            'NUCLEAR': 'Ядерное топливо'
        };
        return types[type] || type;
    };

    const filteredVehicles = vehicles.filter(v => {
        const creationDateFormatted = formatDateForFilter(v.creationDate);
        return (
            (!filters.id || v.id.toString() === filters.id.trim()) &&
            (!filters.name || v.name.toLowerCase() === filters.name.toLowerCase().trim()) &&
            (!filters.coordX || v.coordinates.x.toString() === filters.coordX.trim()) &&
            (!filters.coordY || v.coordinates.y.toString() === filters.coordY.trim()) &&
            (!filters.creationDate || creationDateFormatted.includes(filters.creationDate.trim())) &&
            (!filters.enginePower || v.enginePower === parseFloat(filters.enginePower.trim())) &&
            (!filters.numberOfWheels || v.numberOfWheels === parseInt(filters.numberOfWheels.trim())) &&
            (!filters.capacity || v.capacity === parseFloat(filters.capacity.trim())) &&
            (!filters.distanceTravelled || v.distanceTravelled === parseFloat(filters.distanceTravelled.trim())) &&
            (!filters.fuelConsumption || v.fuelConsumption >= parseFloat(filters.fuelConsumption.trim())) &&
            (!filters.type || getVehicleTypeLabel(v.type).toLowerCase().includes(filters.type.toLowerCase().trim())) &&
            (!filters.fuelType || getFuelTypeLabel(v.fuelType).toLowerCase().includes(filters.fuelType.toLowerCase().trim()))
        );
    });

    let sortedVehicles = [...filteredVehicles];

    if (sortField) {
        sortedVehicles.sort((a, b) => {
            let aVal = a[sortField];
            let bVal = b[sortField];

            if (typeof aVal === 'object' && aVal !== null) {
                if (aVal.x === bVal.x) {
                    aVal = aVal.y ?? 0;
                    bVal = bVal.y ?? 0;
                } else {
                    aVal = aVal.x ?? 0;
                    bVal = bVal.x ?? 0;
                }
            }

            if (typeof aVal === 'string') {

                return sortOrder === 'asc'
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
            }

            return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        });
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedVehicles = sortedVehicles.slice(startIndex, endIndex);

    const handleCreate = async (vehicleData) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/vehicle`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(vehicleData)
            });

            if (!response.ok) {
                throw new Error('Ошибка при создании транспортного средства');
            }

            const newVehicle = await response.json();
            setVehicles([...vehicles, newVehicle]);
            setShowForm(false);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleUpdate = async (id, vehicleData) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/vehicle/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(vehicleData)
            });

            if (!response.ok) {
                throw new Error('Ошибка при обновлении транспортного средства');
            }

            const updatedVehicle = await response.json();
            setVehicles(vehicles.map(v => v.id === id ? updatedVehicle : v));
            setEditingVehicle(null);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Вы уверены, что хотите удалить это транспортное средство?')) {
            return;
        }

        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/vehicle/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Ошибка при удалении транспортного средства');
            }

            setVehicles(vehicles.filter(v => v.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    const handleSearchById = async () => {
        if (!searchId) return;

        setError('');

        try {
            setLoading(true);
            const response = await fetch(`${API_CONFIG.BASE_URL}/vehicle/${searchId}`, {
                headers: { 'Content-Type': 'application/json' }
            });

            if (!response.ok) {
                throw new Error(`Транспортное средство с ID ${searchId} не найдено`);
            }

            const vehicle = await response.json();
            setFoundVehicle(vehicle);
        } catch (err) {
            setError(err.message);
            setFoundVehicle(null);
        } finally {
            setLoading(false);
        }
    };


    if (loading) {
        return (
            <div className="vehicle-list-container">
                <div className="loading">Загрузка...</div>
            </div>
        );
    }

    return (
        <div className="vehicle-list-container">
            <div className="header">
                <h1>Управление коллекцией транспортных средств</h1>
                <div className="vehicle-search">
                    <input
                        type="number"
                        placeholder="Введите ID ТС"
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                    />
                    <button onClick={handleSearchById}>Найти</button>
                </div>
                <div className="header-actions">
                    <button 
                        className="btn btn-secondary"
                        onClick={() => navigate('/special-operations')}
                    >
                        Специальные операции
                    </button>
                    <button 
                        className="btn btn-primary"
                        onClick={() => setShowForm(true)}
                    >
                        Добавить транспортное средство
                    </button>
                </div>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {showForm && (
                <VehicleForm
                    onSubmit={handleCreate}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {editingVehicle && (
                <VehicleForm
                    vehicle={editingVehicle}
                    onSubmit={(data) => handleUpdate(editingVehicle.id, data)}
                    onCancel={() => setEditingVehicle(null)}
                />
            )}

            {vehicles.length === 0 ? (
                <div className="empty-state">
                    <p>Нет транспортных средств в коллекции</p>
                    <button 
                        className="btn btn-primary"
                        onClick={() => setShowForm(true)}
                    >
                        Добавить первое транспортное средство
                    </button>
                </div>
            ) : (
                <VehicleTable
                    vehicles={paginatedVehicles}
                    onEdit={setEditingVehicle}
                    onDelete={handleDelete}
                    currentPage={currentPage}
                    totalPages={Math.ceil(vehicles.length / itemsPerPage)}
                    onPageChange={setCurrentPage}
                    itemsPerPage={itemsPerPage}
                    totalItems={vehicles.length}
                    onItemsPerPageChange={(value) => {
                        setItemsPerPage(value);
                        setCurrentPage(1);
                    }}
                    onSort={handleSort}
                    sortField={sortField}
                    sortOrder={sortOrder}
                    filters={filters}
                    onFilterChange={handleFilterChange}
                />
            )}
            {foundVehicle && (
                <div className="vehicle-details">
                    <h3>Информация о транспортном средстве</h3>
                    <p><strong>ID:</strong> {foundVehicle.id}</p>
                    <p><strong>Название:</strong> {foundVehicle.name}</p>
                    <p><strong>Координаты:</strong> ({foundVehicle.coordinates.x}, {foundVehicle.coordinates.y})</p>
                    <p><strong>Дата создания:</strong> {new Date(foundVehicle.creationDate).toLocaleDateString('ru-RU')}</p>
                    <p><strong>Тип:</strong> {getVehicleTypeLabel(foundVehicle.type)}</p>
                    <p><strong>Мощность двигателя:</strong> {foundVehicle.enginePower} л.с.</p>
                    <p><strong>Количество колес:</strong> {foundVehicle.numberOfWheels}</p>
                    <p><strong>Вместимость:</strong> {foundVehicle.capacity || '-'}</p>
                    <p><strong>Пройденное расстояние:</strong> {foundVehicle.distanceTravelled} км</p>
                    <p><strong>Расход топлива:</strong> {foundVehicle.fuelConsumption} л/100км</p>
                    <p><strong>Тип топлива:</strong> {getFuelTypeLabel(foundVehicle.fuelType)}</p>
                </div>
            )}
        </div>
    );
};

export default VehicleList;
