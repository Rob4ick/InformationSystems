    package com.example.controllers;

    import com.example.dto.VehicleDTO;
    import com.example.model.FuelType;
    import com.example.model.Vehicle;
    import com.example.model.VehicleType;
    import com.example.services.VehicleService;
    import jakarta.validation.Valid;
    import lombok.RequiredArgsConstructor;
    import lombok.extern.slf4j.Slf4j;
    import org.springframework.http.HttpStatus;
    import org.springframework.http.ResponseEntity;
    import org.springframework.web.bind.annotation.*;

    import java.util.List;

    @Slf4j
    @RestController
    @RequiredArgsConstructor
    @RequestMapping("/api/vehicle")
    @CrossOrigin(origins = "http://localhost:3000")
    public class VehicleController {
        private final VehicleService vehicleService;
        private final SseController sseController;

        @PostMapping
        @ResponseBody
        public ResponseEntity<VehicleDTO> createVehicle(@Valid @RequestBody VehicleDTO vehicleDTO) {
            log.info("Пришло: {}", vehicleDTO);

            Vehicle vehicle = vehicleDTO.toVehicle();
            vehicleService.create(vehicle);
            sseController.sendEvent(vehicleService.readAll());

            return new ResponseEntity<>(vehicle.toDTO(), HttpStatus.OK);
        }

        @GetMapping
        public List<VehicleDTO> readAllVehicles() {
            return vehicleService.readAll()
                    .stream()
                    .map(Vehicle::toDTO)
                    .toList();
        }

        @GetMapping("/{id}")
        public ResponseEntity<VehicleDTO> getById(@PathVariable("id") long id) {
            Vehicle vehicle = vehicleService.getById(id);
            if (vehicle == null) {
                return new ResponseEntity<>(HttpStatus.NOT_FOUND);
            }
            VehicleDTO vehicleDTO = vehicle.toDTO();
            return new ResponseEntity<>(vehicleDTO, HttpStatus.OK);
        }

        @PutMapping("/{id}")
        @ResponseBody
        public ResponseEntity<VehicleDTO> updateVehicle(@PathVariable("id") long id,
                                                        @Valid @RequestBody VehicleDTO vehicleDTO) {
            Vehicle vehicle = vehicleDTO.toVehicle();
            vehicleService.update(id, vehicle);
            sseController.sendEvent(vehicleService.readAll());
            return new ResponseEntity<>(vehicleDTO, HttpStatus.OK);
        }

        @DeleteMapping("/{id}")
        @ResponseBody
        public ResponseEntity<Void> deleteVehicle(@PathVariable("id") long id) {
            vehicleService.delete(id);
            sseController.sendEvent(vehicleService.readAll());
            return new ResponseEntity<>(HttpStatus.OK);
        }

        @GetMapping("/special/countLessThan")
        public ResponseEntity<Integer> countObjectByFuelConsumption(@RequestParam("fuelConsumption") float countFuelValue) {
            Integer count = vehicleService.countVehicleWithLowFuelConsumption(countFuelValue);

            return new ResponseEntity<>(count, HttpStatus.OK);
        }

        @GetMapping("/special/greaterThan")
        public ResponseEntity<List<VehicleDTO>> getVehiclesWithHighFuelConsumption(
                @RequestParam("fuelConsumption") float fuelConsumption) {
            List<VehicleDTO> response = vehicleService
                    .getVehiclesWithHighFuelConsumption(fuelConsumption)
                    .stream()
                    .map(Vehicle::toDTO)
                    .toList();
            return new ResponseEntity<>(response, HttpStatus.OK);
        }

        @GetMapping("/special/uniqueFuelTypes")
        public ResponseEntity<List<FuelType>> getUniqueFuelTypes() {
            return new ResponseEntity<>(vehicleService.getUniqueFuelTypes(), HttpStatus.OK);
        }

        @GetMapping("/special/byType")
        public ResponseEntity<List<VehicleDTO>> getVehiclesByType(@RequestParam("type") VehicleType type) {
            List<VehicleDTO> response = vehicleService
                    .getVehicleByType(type)
                    .stream()
                    .map(Vehicle::toDTO)
                    .toList();
            return new ResponseEntity<>(response, HttpStatus.OK);
        }

        @PutMapping("/special/resetDistance/{id}")
        public ResponseEntity<Boolean> resetVehicleDistanceTravelled(@PathVariable("id") int id) {
            Boolean response = vehicleService.resetVehicleDistanceTravelled(id);
            sseController.sendEvent(vehicleService.readAll());
            return new ResponseEntity<>(response, HttpStatus.OK);
        }
    }
