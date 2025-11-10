import React from "react";
const Results = (props) => {
    return (
        <div>
            <h2>Kết quả</h2>
            <p className="result">Bạn trả lời đúng {props.score}/{props.totalQuestionNum} câu</p>
            <div className="resultButtonsContainer">
                <button className="result-button" onClick={props.reviewQuiz}>Xem kết quả</button>
                <button className="result-button" onClick={props.reQuiz}>làm lại</button>
            </div>

        </div>
    )
}
export default Results;