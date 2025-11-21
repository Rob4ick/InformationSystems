    package com.example.controllers;

    import com.example.model.FuelType;
    import com.example.model.Vehicle;
    import com.example.model.VehicleType;
    import com.example.services.VehicleService;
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
        public ResponseEntity<Vehicle> createVehicle(@RequestBody Vehicle vehicle) {
            log.info("Пришло: {}", vehicle);
            vehicleService.create(vehicle);
            sseController.sendEvent(vehicleService.readAll());
            return new ResponseEntity<>(vehicle, HttpStatus.OK);
        }

        @GetMapping
        public List<Vehicle> readAllVehicles() {
            return vehicleService.readAll();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Vehicle> getById(@PathVariable("id") long id) {
            Vehicle vehicle = vehicleService.getById(id);
            if (vehicle == null) {
                return new ResponseEntity<>(HttpStatus.NOT_FOUND);
            }
            return new ResponseEntity<>(vehicle, HttpStatus.OK);
        }

        @PutMapping("/{id}")
        @ResponseBody
        public ResponseEntity<Vehicle> updateVehicle(@PathVariable("id") long id, @RequestBody Vehicle vehicle) {
            vehicleService.update(id, vehicle);
            sseController.sendEvent(vehicleService.readAll());
            return new ResponseEntity<>(vehicle, HttpStatus.OK);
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
        public ResponseEntity<List<Vehicle>> getVehiclesWithHighFuelConsumption(
                @RequestParam("fuelConsumption") float fuelConsumption) {
            List<Vehicle> response = vehicleService.getVehiclesWithHighFuelConsumption(fuelConsumption);
            return new ResponseEntity<>(response, HttpStatus.OK);
        }

        @GetMapping("/special/uniqueFuelTypes")
        public ResponseEntity<List<FuelType>> getUniqueFuelTypes() {
            return new ResponseEntity<>(vehicleService.getUniqueFuelTypes(), HttpStatus.OK);
        }

        @GetMapping("/special/byType")
        public ResponseEntity<List<Vehicle>> getVehiclesByType(@RequestParam("type") VehicleType type) {
            return new ResponseEntity<>(vehicleService.getVehicleByType(type), HttpStatus.OK);
        }

        @PutMapping("/special/resetDistance/{id}")
        public ResponseEntity<Boolean> resetVehicleDistanceTravelled(@PathVariable("id") int id) {
            Boolean ans = vehicleService.resetVehicleDistanceTravelled(id);
            sseController.sendEvent(vehicleService.readAll());
            return new ResponseEntity<>(ans, HttpStatus.OK);
        }
    }
