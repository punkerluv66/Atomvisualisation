import {AtomSimulator} from "./AtomVisualizator";

const container = document.getElementById('app')!;
const atom = new AtomSimulator(container);

atom.setOrbitalCount(1);

const input = document.createElement('input');
input.type = 'range';
input.min = '1';
input.max = '14';
input.value = '1';
input.style.position = 'absolute';
input.style.top = '20px';
input.style.left = '20px';
input.style.width = '200px';
document.body.appendChild(input);

const label = document.createElement('div');
label.style.position = 'absolute';
label.style.top = '50px';
label.style.left = '20px';
label.style.color = 'white';
label.style.fontFamily = 'monospace';
label.innerText = `Displaying up to 1 orbital. Current added: ${atom.getOrbitalLabel(0)}`;
document.body.appendChild(label);

input.addEventListener('input', (e) => {
    const count = parseInt((e.target as HTMLInputElement).value);
    atom.setOrbitalCount(count);
    label.innerText = `Displaying up to ${count} orbitals. Current added: ${atom.getOrbitalLabel(count - 1)}`;
});
