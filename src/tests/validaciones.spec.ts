/// <reference types="jasmine" />

describe('Pruebas Unitarias RNFC - Validaciones y Lógica de Negocio', () => {
  it('debe validar correctamente un dorsal entre 1 y 99', () => {
    const esDorsalValido = (dorsal: number) =>
      Number.isInteger(dorsal) && dorsal >= 1 && dorsal <= 99;
    expect(esDorsalValido(10)).toBeTrue();
    expect(esDorsalValido(0)).toBeFalse();
    expect(esDorsalValido(100)).toBeFalse();
  });

  it('debe validar el formato de correo electrónico', () => {
    const esCorreoValido = (correo: string) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
    expect(esCorreoValido('gestor@rnfc.cl')).toBeTrue();
    expect(esCorreoValido('correo-invalido')).toBeFalse();
  });

  it('debe filtrar jugadores correctamente por club y posición', () => {
    const jugadores = [
      { nombre: 'Brayan Cortés', club: 'Colo-Colo', posicion: 'Arquero' },
      { nombre: 'Arturo Vidal', club: 'Colo-Colo', posicion: 'Mediocampista' },
      { nombre: 'Gabriel Castellón', club: 'U. de Chile', posicion: 'Arquero' },
    ];
    const filtrados = jugadores.filter(
      (j) => j.club === 'Colo-Colo' && j.posicion === 'Arquero'
    );
    expect(filtrados.length).toBe(1);
    expect(filtrados[0].nombre).toBe('Brayan Cortés');
  });

  it('debe verificar permisos de acceso según el rol del usuario', () => {
    const puedeGestionarJugadores = (rol: string) =>
      rol === 'GESTOR' || rol === 'ADMIN';
    expect(puedeGestionarJugadores('GESTOR')).toBeTrue();
    expect(puedeGestionarJugadores('VISITANTE')).toBeFalse();
  });
});