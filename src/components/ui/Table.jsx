import {
    useReactTable
} from '@tanstack/react-table'
import data from '../../../server/estudiantes.json'

// Definicion de las columnas o campos de la tabla
// Para agregar mas o menos columnas, es necesario modificarlo en este arreglo
const columns = [
    {
        header: 'Id',
        accessorKey: 'id'
    },
    {
        header: 'Nombres',
        accessorKey: 'nombres'
    },
    {
        header: 'Apellidos',
        accessorKey: 'apellidos'
    },
    {
        header: 'Grado',
        accessorKey: 'grado'
    },
    {
        header: 'Seccion',
        accessorKey: 'seccion'
    }
]

function Table () {

    // Esta Hook de react-table (useReactTable) espera dos parametros:
    // 1- Es la fuente de data donde se encuentran los datos a usar para mostrar en la tabla
    // 2- Definicion de las columnas o campos que va a tener la tabla
    const alumnosTable = useReactTable({data, columns})
    console.log(alumnosTable)

    return(
        <table className="table-body">
            <thead>
                {
                alumnosTable.getHeaderGroups().map(headerGroup => (
                    <tr key={headerGroup.id}>
                        {
                            headerGroup.headers.map(header => (
                                <th key={header.id}>
                                    {header.column.columnDef.header}
                                </th>
                            ))
                        }
                    </tr>
                ))
                }
            </thead>
            <tbody>
                
            </tbody>
        </table>
    )
}

export default Table;