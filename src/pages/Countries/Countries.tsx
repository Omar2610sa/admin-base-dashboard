import BreadCrumb from '@/components/BreadCrumb/BreadCrumb'
import { Flag } from 'lucide-react'

import { type ColumnDef } from "@tanstack/react-table";

import useFetch from "@/hooks/useFetch"

import { DataTable } from '@/components/app/base-table/data-table';
import Loading from '@/components/Loading';
import TableActions from '@/components/TableActions/TableActions';
import ImagePreviewCell from '@/components/ImagePreviewCell/ImagePreviewCell';
import ActiveStatusCell from '@/components/ActiveStatusCell/ActiveStatusCell';


interface Countries {
    id: number;
    is_active: boolean;
    name: string;
    code: number;
    phone_code: number;
    phone_number_limit: string;
    flag: {
        id: number;
        media: string;
    };
}



const Countries = () => {
    const columns: ColumnDef<Countries>[] = [
        {
            accessorKey: "flag",
            header: "Flag",
            cell: ({ row }) => {
                const imageUrl = row.original.flag?.media;
                return (
                    <ImagePreviewCell imageUrl={imageUrl} alt='flag' />
                );
            }
        },
        {
            accessorKey: "name",
            header: "Name",
        },
        {
            accessorKey: "phone_code",
            header: "Phone Code",
            cell: ({ row }) => (
                <span>+{row.original.phone_code}</span>
            )
        },
        {
            accessorKey: "phone_number_limit",
            header: "Phone Length",
        },
        {
            accessorKey: "is_active",
            header: "Status",
            cell: ({ row }) => (
                <ActiveStatusCell isActive={row.original.is_active} />
            )
        },
        {
            accessorKey: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <TableActions itemId={row.original.id} />
            )
        }

    ]

    const { data: countries, loading } = useFetch<Countries[]>("/dashboard/admin/countries");

    if (loading) {
        return <Loading />
    }

    const data: Countries[] = countries || [];

    return (
        <div className='flex flex-col'>
            {/* Breadcrumb */}
            <BreadCrumb path='Countries' icon={Flag} />
            
            {/* App table */}
            <DataTable columns={columns} data={data} searchColumnId='name' />
        </div>
    )
}

export default Countries