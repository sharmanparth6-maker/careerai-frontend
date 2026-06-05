function CompanyCard({ company }) {
  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 transition duration-300">

      <h1 className="text-2xl font-bold">
        {company.name}
      </h1>

      <p className="text-slate-400 mt-3">
        Hiring actively on CareerAI
      </p>

    </div>

  )
}

export default CompanyCard