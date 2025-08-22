import React, { useState } from 'react'
import UserTable from './Components/UserTable'
import { defaultData,type Person } from './UserData/data'
import type { ColumnDef } from '@tanstack/table-core'
import './App.css'

const columns: ColumnDef<Person>[] = [
  {
    header: 'Name',
    accessorKey: 'name',
  },
  {
    header: 'Age',
    accessorKey: 'age',
  },
  {
    header: 'Phone No',
    accessorKey: 'phoneNo',
  },
  {
    header: 'City',
    accessorKey: 'city',
  },
  {
    header: 'State',
    accessorKey: 'state',
  },
  {
    header: 'Country',
    accessorKey: 'country',
  },
]

function App() {
  return (
    <>
      <div className="App">
      <UserTable 
        data={defaultData}
        columns={columns}
        filterableColumns={['city', 'state']}
        initialPageSize={5}
      />
    </div>
    </>
  )
}

export default App