import { DataTable } from '@/components/app/base-table/data-table'
import BreadCrumb from '@/components/BreadCrumb/BreadCrumb'
import Loading from '@/components/Loading'
import TableActions from '@/components/TableActions/TableActions'
import useFetch from '@/hooks/useFetch'
import type { ColumnDef } from '@tanstack/react-table'
import { Package } from 'lucide-react'
import React from 'react'


interface Packages {
    id: number
    name: string
    is_active: boolean
    price: number
}

const Packages = () => {
    const columns: ColumnDef<Packages>[] = [
        {
            accessorKey: "id",
            header: "#"
        },
        {
            accessorKey: "name",
            header: "Name"
        },
        {
            accessorKey: "price",
            header: "Price",
            cell: ({ row }) => {
                return (
                    <div>
                        {
                            row.original.price
                        }
                        <span className='ml-1'>SAR</span>
                    </div>
                )
            }
        },
        {
            accessorKey: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <TableActions
                    to={`/packages/edit/${row.original.id.toString()}`}
                    itemId={row.original.id}
                    itemName={row.original.name || "Package"}
                    endpoint="/dashboard/admin/packages"
                    onDeleteSuccess={() => {
                        console.log("Package deleted, refresh table")
                    }}
                />
            )
        }
    ]

    const { data: packages, loading } = useFetch<Packages[]>("/dashboard/admin/packages");
    if (loading) return <Loading />
    const data: Packages[] = packages || [];


    return (
        <div className='flex flex-col gap-5'>
            {/* Breadcrumb */}
            <BreadCrumb path='Packages' icon={Package} />

            {/* App Table */}
            <DataTable columns={columns}
                data={data}
                searchColumnId="name"
                add
                nameAdd="Packages"
                addPath="/packages/add"
            />
        </div>
    )
}

export default Packages