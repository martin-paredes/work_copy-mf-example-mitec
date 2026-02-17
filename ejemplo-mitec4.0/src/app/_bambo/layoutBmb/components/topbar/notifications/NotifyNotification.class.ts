export class NotifyNotification {

    SemanaEntreFechas(inicio: any, fin: any) {
        const oneDay = 1000 * 3600 * 24;
        const fechaFin = new Date(fin);

        if (inicio.notify) {
            const fechaInicio: Date = new Date(inicio.fechA_INICIO)
            const diffDays = Math.round(Math.abs((fechaInicio.getTime() - fechaFin.getTime()) / (oneDay)));
            if (diffDays === 0) {
                return this.diasEntreFecha(inicio.fechA_INICIO, fin);
            } else {
                return diffDays.toString() + 'd'

            }
        } else {
            if (inicio.colaboradores) {
                const _inicio = inicio.Start_date?.split(' ');
                const fechaInicio: Date = new Date(_inicio);
                const diffDays = Math.round(Math.abs((fechaInicio.getTime() - fechaFin.getTime()) / (oneDay)));
                if (diffDays === 0) {
                    return this.diasEntreFecha(_inicio, fin);
                } else {
                    return diffDays.toString() + 'd'
                }
            } else {
                const fechaInicio: Date = new Date(`${inicio.fecha_x0020_Fin.replace('Z', '')}`);
                const diffDays = Math.round(Math.abs((fechaInicio.getTime() - fechaFin.getTime()) / (oneDay)));

                if (diffDays === 0) {
                    return this.diasEntreFecha(inicio, fin);
                } else {
                    return diffDays.toString() + 'd'
                }
            }

        }
    }

    diasEntreFecha(inicio: any, fin: any) {
        const oneDay = 24 * 60 * 60 * 1000;
        const fechaInicio = new Date(inicio);
        const fechaFin = new Date(fin);

        const diffDays = Math.round(Math.abs((fechaInicio.getTime() - fechaFin.getTime()) / (oneDay)));
        if (diffDays === 0) {
            return this.horasEntreFecha(inicio, fin);
        } else {
            // return diffDays.toString() + (diffDays <= 1 ? ' hora' : ' horas');
            return diffDays.toString() + 'h';
            // + ' ' + this.minutosEntreFechas(new Date(fechaInicio.getTime() + (diffDays * oneDay) ), fin);
        }
    }

    horasEntreFecha(inicio: any, fin: any) {
        const oneDay = 60 * 60 * 1000; // seconds*milliseconds
        const fechaInicio = new Date(inicio);
        const fechaFin = new Date(fin);

        const diffDays = Math.round(Math.abs((fechaFin.getTime() - fechaInicio.getTime()) / (oneDay)));
        if (diffDays === 0) {
            return this.minutosEntreFecha(inicio, fin);
        } else {
            // return diffDays.toString() + (diffDays <= 1 ? ' hora' : ' horas');
            return diffDays.toString() + 'h';
        }
    }

    minutosEntreFecha(inicio: any, fin: any) {
        const oneDay = 60 * 1000; // seconds*milliseconds
        const fechaInicio = new Date(inicio);
        const fechaFin = new Date(fin);

        const diffDays = Math.round(Math.abs((fechaFin.getTime() - fechaInicio.getTime()) / (oneDay)));
        if (diffDays > 1) {
            // return (diffDays === 0 ? 1 : diffDays).toString() + (diffDays <= 1 ? ' minuto' : ' minutos');
            return (diffDays === 0 ? 1 : diffDays).toString() + 'm';
        } else {
            return '';
        }
    }

    compararTiempo(a: any, b: any) {
        const unidadA = a.tiempo.charAt(a.tiempo.length - 1);
        const unidadB = b.tiempo.charAt(b.tiempo.length - 1);
        const numeroA = parseInt(a.tiempo.slice(0, -1));
        const numeroB = parseInt(b.tiempo.slice(0, -1));

        // Ordenar las unidades de tiempo (m, h, d) de menor a mayor
        const ordenUnidades = ["m", "h", "d"];
        const indiceUnidadA = ordenUnidades.indexOf(unidadA);
        const indiceUnidadB = ordenUnidades.indexOf(unidadB);

        if (indiceUnidadA !== indiceUnidadB) {
            return indiceUnidadA - indiceUnidadB;
        }

        // Si las unidades de tiempo son iguales, comparar los números
        return numeroA - numeroB; // Ordenar de mayor a menor
    }


    // Agregar este método a tu componente
    public extractDateAndTime(timestamp: string): { fecha: string, hora: string } {
        const fecha = new Date(timestamp);

        // Formato día/mes/año
        const dia = fecha.getDate().toString().padStart(2, '0');
        const mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
        const año = fecha.getFullYear();
        const fechaFormateada = `${dia}/${mes}/${año}`;

        // Formato hora HH:MM
        const horas = fecha.getHours().toString().padStart(2, '0');
        const minutos = fecha.getMinutes().toString().padStart(2, '0');
        const horaFormateada = `${horas}:${minutos}`;

        return {
            fecha: fechaFormateada,
            hora: horaFormateada
        };
    }
}