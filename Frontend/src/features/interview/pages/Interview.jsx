import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useInterview } from "../hooks/useInterview"
import "./interviewDesk.scss"

export default function InterviewDesk(){

  const { interviewId } = useParams()

  const { interviewReport, getReportById } = useInterview()

  useEffect(()=>{
    if(interviewId){
      getReportById(interviewId)
    }
  },[interviewId])

  if(!interviewReport){
    return <div className="loading">Loading Interview Report...</div>
  }

  return(

    <div className="interview-container">

      <div className="interview-header">
        <h1>Interview Analysis</h1>
        <p>Your AI generated interview preparation report</p>
      </div>

      <div className="report-grid">

        <div className="report-card">
          <h3>Match Score</h3>
          <p className="score">{interviewReport.matchScore}%</p>
        </div>

        <div className="report-card">
          <h3>Skill Gaps</h3>
          <ul>
            {interviewReport.skillGaps?.map((skill,index)=>(
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="report-card">
          <h3>Technical Questions</h3>
          <ul>
            {interviewReport.technicalQuestions?.map((q,index)=>(
              <li key={index}>{q}</li>
            ))}
          </ul>
        </div>

        <div className="report-card">
          <h3>Behavioral Questions</h3>
          <ul>
            {interviewReport.behavioralQuestions?.map((q,index)=>(
              <li key={index}>{q}</li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  )
}