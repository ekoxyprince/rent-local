

function RentalForm({children}) {
  return (
    <form className="search-form">
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        {children}
      </div>
    </div>
  </form>
  )
}

export default RentalForm