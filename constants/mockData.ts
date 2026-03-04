import { Book, EventItem } from '../models/types';

export const BOOKS: Book[] = [
  { id: 'b1', title: 'Cien Años de Soledad', author: 'Gabriel García Márquez', type: 'Ficción', category: 'Realismo Mágico' },
  { id: 'b2', title: 'Don Quijote', author: 'Miguel de Cervantes', type: 'Clásico', category: 'Novela' },
  { id: 'b3', title: 'El Aleph', author: 'Jorge Luis Borges', type: 'Relatos', category: 'Cuentos' },
  { id: 'b4', title: 'La Sombra del Viento', author: 'Carlos Ruiz Zafón', type: 'Ficción', category: 'Misterio' },
  { id: 'b5', title: 'Introducción a React', author: 'Autor Ejemplo', type: 'Técnico', category: 'Programación' },
  { id: 'b6', title: 'Aprendiendo TypeScript', author: 'Autor Ejemplo', type: 'Técnico', category: 'Programación' }
];

export const EVENTS: EventItem[] = [
  {
    id: 'e1',
    name: 'Club de Lectura: Realismo Mágico',
    description: 'Charla y debate sobre obras clave del realismo mágico.',
    date: '2026-04-10',
    time: '18:00',
    place: 'Sala Principal',
    moderator: 'María Pérez',
    capacity: 30
  },
  {
    id: 'e2',
    name: 'Taller: Escritura Creativa',
    description: 'Actividad práctica para desarrollar relatos cortos.',
    date: '2026-04-17',
    time: '16:00',
    place: 'Aula 2',
    moderator: 'Roberto López',
    capacity: 20
  },
  {
    id: 'e3',
    name: 'Charla: Historia de la Biblioteca',
    description: 'Recorrido histórico y anécdotas de la institución.',
    date: '2026-05-02',
    time: '11:00',
    place: 'Auditorio',
    moderator: 'Ana García',
    capacity: 100
  }
];
