import React from 'react';
import './VehicleTable.css';

const VehicleTable = ({ vehicles, onEdit, onDelete, currentPage, totalPages, onPageChange, itemsPerPage, totalItems, onItemsPerPageChange, onSort, sortField, sortOrder, filters, onFilterChange }) => {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ru-RU');
    };

    const formatCoordinates = (coordinates) => {
        return `(${coordinates.x}, ${coordinates.y})`;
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

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    return (
        <div className="vehicle-table-container">
            <table className="vehicle-table">
                <thead>
                    <tr>
                        <th onClick={() => onSort('id')}>
                            ID {sortField === 'id' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('name')}>
                            Название {sortField === 'name' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('coordinates')}>
                            Координаты {sortField === 'coordinates' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('creationDate')}>
                            Дата создания {sortField === 'creationDate' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('type')}>
                            Тип {sortField === 'type' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('enginePower')}>
                            Мощность двигателя {sortField === 'enginePower' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('numberOfWheels')}>
                            Количество колес {sortField === 'numberOfWheels' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('capacity')}>
                            Вместимость {sortField === 'capacity' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('distanceTravelled')}>
                            Пройденное расстояние {sortField === 'distanceTravelled' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('fuelConsumption')}>
                            Расход топлива {sortField === 'fuelConsumption' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('fuelType')}>
                            Тип топлива {sortField === 'fuelType' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th onClick={() => onSort('registrationNumber')}>
                            Номер регистрации {sortField === 'registrationNumber' && (sortOrder === 'asc' ? '▲' : '▼')}
                        </th>
                        <th>Действия</th>
                    </tr>
                    <tr className="filters-row">
                        <th><input type="text" value={filters.id} onChange={(e) => onFilterChange('id', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.name} onChange={(e) => onFilterChange('name', e.target.value)} placeholder="Фильтр..." /></th>
                        <th>
                            <input type="text" value={filters.coordX} onChange={(e) => onFilterChange('coordX', e.target.value)} style={{ width: '45%' }} placeholder="X" />
                            <input type="text" value={filters.coordY} onChange={(e) => onFilterChange('coordY', e.target.value)} style={{ width: '45%', marginLeft: '5%' }} placeholder="Y" />
                        </th>
                        <th><input type="text" value={filters.creationDate} onChange={(e) => onFilterChange('creationDate', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.type} onChange={(e) => onFilterChange('type', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.enginePower} onChange={(e) => onFilterChange('enginePower', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.numberOfWheels} onChange={(e) => onFilterChange('numberOfWheels', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.capacity} onChange={(e) => onFilterChange('capacity', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.distanceTravelled} onChange={(e) => onFilterChange('distanceTravelled', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.fuelConsumption} onChange={(e) => onFilterChange('fuelConsumption', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.fuelType} onChange={(e) => onFilterChange('fuelType', e.target.value)} placeholder="Фильтр..." /></th>
                        <th><input type="text" value={filters.registrationNumber} onChange={(e) => onFilterChange('registrationNumber', e.target.value)} placeholder="Фильтр..." /></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {vehicles.map(vehicle => (
                        <tr key={vehicle.id}>
                            <td>{vehicle.id}</td>
                            <td>{vehicle.name}</td>
                            <td>{formatCoordinates(vehicle.coordinates)}</td>
                            <td>{formatDate(vehicle.creationDate)}</td>
                            <td>
                                <span className="vehicle-type-badge">
                                    {getVehicleTypeLabel(vehicle.type)}
                                </span>
                            </td>
                            <td>{vehicle.enginePower} л.с.</td>
                            <td>{vehicle.numberOfWheels}</td>
                            <td>{vehicle.capacity || '-'}</td>
                            <td>{vehicle.distanceTravelled} км</td>
                            <td>{vehicle.fuelConsumption} л/100км</td>
                            <td>
                                <span className="fuel-type-badge">
                                    {getFuelTypeLabel(vehicle.fuelType)}
                                </span>
                            </td>
                            <td>{vehicle.registrationNumber || '—'}</td>
                            <td className="actions-cell">
                                <button 
                                    className="btn btn-edit"
                                    onClick={() => onEdit(vehicle)}
                                    title="Редактировать"
                                >
                                    ✏️
                                </button>
                                <button 
                                    className="btn btn-delete"
                                    onClick={() => onDelete(vehicle.id)}
                                    title="Удалить"
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="pagination">
                <div className="pagination-size-selector">
                    <label htmlFor="itemsPerPage">Элементов на странице:</label>
                    <select 
                        id="itemsPerPage"
                        value={itemsPerPage} 
                        onChange={(e) => onItemsPerPageChange(parseInt(e.target.value))}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </select>
                </div>

                <div className="pagination-controls">
                    {totalPages > 1 && (
                        <>
                            <button 
                                onClick={() => onPageChange(1)}
                                disabled={currentPage === 1}
                                title="Первая страница"
                            >
                                ««
                            </button>
                            <button 
                                onClick={() => onPageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                title="Предыдущая страница"
                            >
                                «
                            </button>
                            
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum;
                                if (totalPages <= 5) {
                                    pageNum = i + 1;
                                } else if (currentPage <= 3) {
                                    pageNum = i + 1;
                                } else if (currentPage >= totalPages - 2) {
                                    pageNum = totalPages - 4 + i;
                                } else {
                                    pageNum = currentPage - 2 + i;
                                }
                                
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => onPageChange(pageNum)}
                                        className={currentPage === pageNum ? 'active' : ''}
                                        title={`Страница ${pageNum}`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                            
                            <button 
                                onClick={() => onPageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                title="Следующая страница"
                            >
                                »
                            </button>
                            <button 
                                onClick={() => onPageChange(totalPages)}
                                disabled={currentPage === totalPages}
                                title="Последняя страница"
                            >
                                »»
                            </button>
                        </>
                    )}
                </div>

                <div className="pagination-info">
                    Показано {startItem}-{endItem} из {totalItems}
                </div>
            </div>
        </div>
    );
};

export default VehicleTable;
