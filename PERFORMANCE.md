# Performance Optimization Report

## Baseline Measurements

> Commit duration = Render + Layout effects + Passive effects

### Interaction A: Sort countries

- **Commit duration**: 0.33 / 0.27 / 0.28 s
- **Render duration**: 329.4 / 270.3 / 282 ms
- **Screenshot**: ![screenshot](./screenshots/baseline/InteractionA.png)

### Interaction B: Search countries

- **Commit duration**: 0.04 / 0.15 / 0.16 s
- **Render duration**: 39.6 / 148.5 / 159.9 ms
- **Screenshot**: ![screenshot](./screenshots/baseline/InteractionB.png)

### Interaction C: Change year

- **Commit duration**: 0.29 / 0.26 / 0.26 s
- **Render duration**: 287 / 264.6 / 259.5 ms
- **Screenshot**: ![screenshot](./screenshots/baseline/InteractionC.png)

### Interaction D: Toggle column

- **Commit duration**: 0.27 / 0.28 / 0.27 s
- **Render duration**: 273.8 / 276.9 / 267.9 ms
- **Screenshot**: ![screenshot](./screenshots/baseline/InteractionD.png)

## Optimized Measurements

### Interaction A: Sort countries

- **Commit duration**: \_\_\_ s
- **Render duration**: \_\_\_ ms
- **Screenshot**: ![screenshot](image.png)

### Interaction B: Search countries

- **Commit duration**: \_\_\_ s
- **Render duration**: \_\_\_ ms
- **Screenshot**: ![screenshot](image.png)

### Interaction C: Change year

- **Commit duration**: \_\_\_ s
- **Render duration**: \_\_\_ ms
- **Screenshot**: ![screenshot](image.png)

### Interaction D: Toggle column

- **Commit duration**: \_\_\_ s
- **Render duration**: \_\_\_ ms
- **Screenshot**: ![screenshot](image.png)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | 294           | \_\_\_         | \_\_\_%     |
| Search countries | 116           | \_\_\_         | \_\_\_%     |
| Change year      | 270           | \_\_\_         | \_\_\_%     |
| Toggle column    | 273           | \_\_\_         | \_\_\_%     |
| **Average**      | **238**       | **\_\_\_**     | **\_\_\_%** |
