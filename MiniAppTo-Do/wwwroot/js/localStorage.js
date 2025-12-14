// Funciones para manejar localStorage con las tareas

export function guardarTareas(tareas) {
    try {
        localStorage.setItem('tareas', JSON.stringify(tareas));
    } catch (error) {
        console.error('Error al guardar tareas en localStorage:', error);
    }
}

export function getTareas() {
    try {
        const tareasJson = localStorage.getItem('tareas');
        if (tareasJson) {
            return JSON.parse(tareasJson);
        }
        return [];
    } catch (error) {
        console.error('Error al obtener tareas de localStorage:', error);
        return [];
    }
}

