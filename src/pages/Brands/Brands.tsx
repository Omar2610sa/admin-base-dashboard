import BreadCrumb from '@/components/BreadCrumb/BreadCrumb'
import ImagePreviewCell from '@/components/ImagePreviewCell/ImagePreviewCell'
import TableActions from '@/components/TableActions/TableActions'
import { Button } from '@/components/ui/button'
import type { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown, LucideShoppingBag } from 'lucide-react'
import useFetch from '@/hooks/useFetch'
import Loading from '@/components/Loading'
import { DataTable } from '@/components/app/base-table/data-table'
import ActiveStatusCell from '@/components/ActiveStatusCell/ActiveStatusCell'


interface Brands {
    id: number
    name: string
    slug: string
    image: {
        media: string | "-"
        alt: string
    }
    is_active: boolean
}

const Brands = () => {

    const columns: ColumnDef<Brands>[] = [
        {
            accessorKey: "image",
            header: "Image",
            cell: ({ row }) => (
                <ImagePreviewCell
                    imageUrl={row.original.image.media}
                    alt={row.original.image.alt}
                />
            )
        },
        {
            accessorKey: "name",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Name
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
        },
        {
            accessorKey: "slug",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Slug
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
        },
        {
            accessorKey: 'is_active',
            header: "Status",
            cell: ({ row }) => {
                return (

                    <ActiveStatusCell isActive={row.original.is_active} />
                )
            }
        },
        {
            accessorKey: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <TableActions
                    to={`/brands/edit/${row.original.id.toString()}`}
                    itemId={row.original.id}
                    itemName={row.original.name || "Brand"}
                    endpoint="/dashboard/admin/brands"
                    onDeleteSuccess={() => {
                    }}
                />
            )
        }
    ]


    const { data: brands, loading } = useFetch<Brands[]>("/dashboard/admin/brands");
    if (loading) return <Loading />
    const data: Brands[] = brands || [];

    return (
        <div className='flex flex-col gap-5'>
            {/* BreadCrumb */}
            <BreadCrumb path='Brands' icon={LucideShoppingBag} />

            {/* App table */}
            <DataTable columns={columns}
                data={data}
                searchColumnId="name"
                add
                nameAdd="Brands"
                addPath="/brands/add" />
        </div>
    )
}

export default Brands