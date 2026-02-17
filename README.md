# Atom: Quantum Orbital Visualizer

A physically accurate 3D visualization of hydrogen-like atom orbitals using the Schrödinger equation. This project calculates electron probability density clouds based on quantum mechanical wave functions.

## Features

- **Real Quantum Math**: Implements the Schrödinger equation for hydrogen-like atoms.
- **Wave Function Decomposition**: 
  - **Radial Part**: Calculated using Generalized Laguerre Polynomials ($L_n^k$).
  - **Angular Part**: Calculated using Associated Legendre Polynomials ($P_l^m$) and Real Spherical Harmonics ($Y_{lm}$).
- **Monte Carlo Sampling**: Uses Acceptance-Rejection sampling to generate point clouds proportional to the probability density $|\psi|^2$.
- **High Performance**: Built with Three.js and TypeScript, using GPU-accelerated point clouds.
- **Interactive UI**: Slider to add/remove orbitals from $1s$ up to $3d$.

## Visual Gallery


### Orbitals Examples
Here is how the probability density looks for different quantum numbers:

| State | Quantum Numbers (n, l, m) | Description |
| :--- | :--- | :--- |
| **1s** | (1, 0, 0) | Spherical symmetry, highest density at the nucleus. |
| **2p** | (2, 1, 0) | Two-lobed shape along the Z-axis. |
| **3d** | (3, 2, 2) | Complex multi-lobed structure. |

![1s Orbital](https://github.com/user-attachments/assets/37ba173a-74ed-4294-a089-d3acb59bd48a)

![2p Orbital](https://github.com/user-attachments/assets/2504299a-5d89-4365-941d-8afc84b49faa)

![3d Orbital](https://github.com/user-attachments/assets/427ff87a-f12b-4698-aea3-84d67bbbee92)

## Mathematical Background

The wave function $\psi_{nlm}(r, 	heta, \phi)$ is defined as:

$$\psi_{nlm}(r, 	heta, \phi) = R_{nl}(r) Y_{lm}(	heta, \phi)$$

Where:
- $n$: Principal quantum number (energy level)
- $l$: Azimuthal quantum number (orbital shape)
- $m$: Magnetic quantum number (orbital orientation)

The probability of finding an electron in a specific region is proportional to $|\psi|^2$.

## Project Structure

- `src/QuantumMath.ts`: Core mathematical functions (Factorials, Legendre, Laguerre, Spherical Harmonics).
- `src/AtomVisualizator.ts`: 3D Engine logic, probability sampling, and orbital definitions.
- `src/index.ts`: UI and application entry point.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running

To start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Orbitals Supported

Currently, the visualizer supports:
- **s-orbitals**: 1s, 2s, 3s ($l=0$)
- **p-orbitals**: 2p, 3p ($l=1$)
- **d-orbitals**: 3d ($l=2$)
