"use client"

import {
    type ColumnDef,
    flexRender,
    getCoreRowModel,
    useReactTable,
    getPaginationRowModel,
    type SortingState,
    getSortedRowModel,
    type ColumnFiltersState,
    getFilteredRowModel,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
import { DataTablePagination } from "@/components/TablePagination"
import { useMemo, useState } from "react"

import { PlusCircle, SearchXIcon } from "lucide-react"
import FiltersBtns from "@/components/FiltersBtns/FiltersBtns"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[],
    searchColumnId?: string
    nameAdd?: string
    addPath?: string
    add?: boolean
}

export function DataTable<TData, TValue>({
    columns,
    data,
    searchColumnId,
    add,
    nameAdd,
    addPath
}: DataTableProps<TData, TValue>) {

    const [sorting, setSorting] = useState<SortingState>([])

    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
        []
    )

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        getSortedRowModel: getSortedRowModel(),
        onColumnFiltersChange: setColumnFilters,
        getFilteredRowModel: getFilteredRowModel(),
        state: {
            sorting,
            columnFilters
        },
    })


    // map column id -> header key للشاشات الصغيرة
    const headerMap = useMemo(() => {
        const map: Record<string, string> = {};
        const groups = table.getHeaderGroups();

        if (groups.length) {
            groups[0].headers.forEach((h) => {
                const header = h.column.columnDef.header;

                if (typeof header === "string") {
                    map[h.column.id] = header;
                }
            });
        }

        return map;
    }, [table]);

    const rows = table.getRowModel().rows;
    const isEmpty = rows.length === 0;


    const navigate = useNavigate();
    return (
        <div className="flex flex-col gap-5 md:gap-0">
            <div className="flex flex-col md:flex-row items-start md:items-center md:justify-between">

                {/* Filters */}
                {searchColumnId && (
                    <FiltersBtns table={table} columnId={searchColumnId} />
                )}
                {/* Add Button */}
                {
                    add && (

                        <Button
                            onClick={() => addPath && navigate(addPath)}
                            className="bg-sidebar-accent text-white p-4 ">
                            <PlusCircle /> Add {nameAdd}
                        </Button>
                    )}
            </div>
            <div className="overflow-hidden hidden md:block rounded-md border">
                {/* Table */}
                <Table className=" text-center bg-sidebar">
                    <TableHeader >
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead className="text-sidebar-accent font-bold  text-center " key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell className=" py-5 px-3 " key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    <SearchXIcon className="mx-auto h-20 w-20 my-20" />
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>

                </Table>

            </div>

            <div className="space-y-3 md:hidden ">

                {!isEmpty ? (
                    <div className="space-y-6">

                        {rows.map((row) => (
                            <div
                                key={row.id}
                                className="rounded-xl border border-sidebar-accent bg-sidebar shadow-sm"
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <div
                                        key={cell.id}
                                        className="px-4 py-3 flex items-center justify-between gap-3 border-b last:border-b-0 border-gray-100 dark:border-gray-800"
                                    >

                                        {/* التسمية */}
                                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                                            {headerMap[cell.column.id] || cell.column.id}
                                        </span>

                                        {/* القيمة */}
                                        <div className="flex-1 text-end">
                                            <div className="text-sm text-gray-900 dark:text-gray-100 truncate">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </div>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        ))}

                    </div>
                ) : (
                    <div className="w-full flex flex-col gap-4 bg-white dark:bg-gray-900 items-center justify-center min-h-60 py-10 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">

                        {/* <GlobalsIcon name="NoData" /> */}

                        <h3 className="font-medium text-primary uppercase dark:!text-secondary text-sm">
                            No Data
                        </h3>

                    </div>
                )}
            </div>
            <div className="mt-3">

                <DataTablePagination table={table} />
            </div>
        </div>
    )
}