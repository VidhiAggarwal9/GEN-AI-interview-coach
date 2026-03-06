import "./aipage.scss";
function AIPage(){

  return(
    <div className="container">

      <h2>Generate AI Interview Strategy</h2>

      <input type="text" placeholder="Paste Resume Link" />
      <input type="text" placeholder="Job Description" />

      <button>
        Generate Strategy
      </button>

    </div>
  )

}

export default AIPage;