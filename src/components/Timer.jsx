import { Clock } from "lucide-react";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrementTimer } from "../store/quizSlice";

function Timer() {
    const dispatch = useDispatch();
    const { timeLeft, isTimerActive} = useSelector((state) => state.quiz);

    useEffect(() => {
        let interval;

        if(isTimerActive && timeLeft > 0) {
            interval = setInterval(() => {
                dispatch(decrementTimer())
            }, 1000);

            return () => {
                if(interval) {
                    clearInterval(interval);
                }
            }
        }
    },[dispatch,isTimerActive, timeLeft]);

    // get time colors
    const getTimeColor = () => {
        if(timeLeft > 120) return "text-green-600";
        if(timeLeft > 60) return "text-yellow-600";
        return "text-red-600";
    }

    // stop - 1;
    const formatTime = (seconds) => {
        const min = Math.floor(seconds / 60);
        const secs = seconds % 6;
        return `${min.toString().padStart(2, 0)}:${secs.toString().padStart(2, 0)}`;
    }

    return (
        <div className={`flex items-center space-x-2 ${getTimeColor()}`}>
            <Clock size={20}/>
            <span className="font-mono text-lg font-semibold">{formatTime(timeLeft)}</span>
        </div>
    );
}

export default Timer;
