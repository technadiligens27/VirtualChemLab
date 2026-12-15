import {
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  useEffect,
} from "react"

import { gsap } from "gsap"

import {
  MainGuidelineContext,
} from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

import "./ExperimentTaskSidebar.css"

const ExperimentTaskSidebar = ({
  title = "Experiment",
  tasks = [],
}) => {

  const {
    selectedLesson,
    lessonStep,
    labResetKey,isExplanationOpen
  } = useContext(MainGuidelineContext)

  const sidebarRef = useRef(null)
  const arrowRef = useRef(null)

  const isOpenRef = useRef(true)

  const [isOpen, setIsOpen] = useState(true)

  const [completedTaskIds, setCompletedTaskIds] =
    useState([])

  // =========================================================
  // RESET COMPLETED TASKS
  // =========================================================

  useEffect(() => {

    setCompletedTaskIds([])

  }, [labResetKey])

  // =========================================================
  // DETECT COMPLETED TASKS
  // =========================================================

  useEffect(() => {

   const newlyCompletedTasks = tasks
  .filter((task) => {

    const isCurrentLesson =
      selectedLesson === task.selectedLesson

    const hasReachedCompletedStep =
      lessonStep >= task.completedStep

    const isCompletedInCurrentLesson =
      isCurrentLesson &&
      hasReachedCompletedStep

    const isCompletedInPreviousLesson =
      task.completedInLessons?.includes(
        selectedLesson
      )

    return (
      isCompletedInCurrentLesson ||
      isCompletedInPreviousLesson
    )

  })
  .map((task) => task.id)

    if (newlyCompletedTasks.length === 0) return

    setCompletedTaskIds((previous) => {

      const updatedTasks = [
        ...new Set([
          ...previous,
          ...newlyCompletedTasks,
        ]),
      ]

      if (updatedTasks.length === previous.length) {
        return previous
      }

      return updatedTasks

    })

  }, [
    selectedLesson,
    lessonStep,
    tasks,
    labResetKey,
  ])

  // =========================================================
  // CALCULATE PROGRESS
  // =========================================================

  const completedTasks = tasks.filter(
    (task) => completedTaskIds.includes(task.id)
  ).length

  const progressPercentage =
    tasks.length > 0
      ? (completedTasks / tasks.length) * 100
      : 0

  // =========================================================
  // INITIAL SLIDE ANIMATION
  // =========================================================

  useLayoutEffect(() => {

    const sidebar = sidebarRef.current
    const arrow = arrowRef.current

    if (!sidebar || !arrow) return

    // Start outside the RIGHT side.

    gsap.set(sidebar, {
      xPercent: 100,
    })

    gsap.set(arrow, {
      rotation: 180,
    })

    // Slide into view.

    gsap.to(sidebar, {
      xPercent: 0,

      duration: 0.8,

      delay: 0.2,

      ease: "power3.inOut",
    })

    gsap.to(arrow, {
      rotation: 0,

      duration: 0.8,

      delay: 0.2,

      ease: "power3.inOut",
    })

    return () => {

      gsap.killTweensOf(sidebar)

      gsap.killTweensOf(arrow)

    }

  }, [])

  // =========================================================
  // OPEN / CLOSE SIDEBAR
  // =========================================================

  const handleToggle = () => {

    const sidebar = sidebarRef.current
    const arrow = arrowRef.current

    if (!sidebar || !arrow) return

    const nextOpenState = !isOpenRef.current

    isOpenRef.current = nextOpenState

    setIsOpen(nextOpenState)

    gsap.killTweensOf(sidebar)

    gsap.killTweensOf(arrow)

    gsap.to(sidebar, {
      xPercent: nextOpenState ? 0 : 100,

      duration: 0.6,

      ease: "power3.inOut",
    })

    gsap.to(arrow, {
      rotation: nextOpenState ? 0 : 180,

      duration: 0.6,

      ease: "power3.inOut",
    })

  }

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="experiment-task-wrapper">

      <aside
        className="experiment-task-sidebar"
        ref={sidebarRef}
      >

        {/* ================================================
            HEADER
        ================================================ */}

        <div className="experiment-task-header">
          <h1>Experiment Tasks</h1>
        </div>

        {/* ================================================
            SIDE TOGGLE
        ================================================ */}

        <button
          type="button"
          className="experiment-task-toggle"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? "Close experiment tasks"
              : "Open experiment tasks"
          }
        >
          <img
            ref={arrowRef}
            src="./side-arrow.webp"
            alt=""
          />
        </button>

        {/* ================================================
            INNER CONTAINER
        ================================================ */}

        <div
          className="experiment-task-inner"
          aria-hidden={!isOpen}
        >

          {/* EXPERIMENT TITLE */}

          <div className="experiment-task-title">

            <h2>{title}</h2>

            <p>
              Complete the following tasks to finish
              the experiment.
            </p>

          </div>

          {/* ==============================================
              PROGRESS
          ============================================== */}

          <div className="experiment-task-progress">

            <div className="experiment-progress-info">

              <span>Your Progress</span>

              <strong>
                {completedTasks}/{tasks.length}
              </strong>

            </div>

            <div
              className="experiment-progress-track"
              role="progressbar"
              aria-label="Experiment progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={
                Math.round(progressPercentage)
              }
            >

              <div
                className="experiment-progress-fill"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />

            </div>

          </div>

          {/* ==============================================
              TASK LIST
          ============================================== */}

          <div className="experiment-task-list">

            {tasks.map((task, index) => {

              const isCompleted =
                completedTaskIds.includes(task.id)

              const isActive =
                !isCompleted &&
                selectedLesson === task.selectedLesson &&
                lessonStep >= task.startStep &&
                lessonStep < task.completedStep

              return (
                <div
                  key={task.id}
                  className={`
                    experiment-task-item
                    ${
                      isCompleted
                        ? "experiment-task-completed"
                        : isActive
                          ? "experiment-task-active"
                          : "experiment-task-pending"
                    }
                  `}
                  aria-current={
                    isActive ? "step" : undefined
                  }
                >

                  {/* TASK STATUS ICON */}

                  <div className="experiment-task-status">

                    {isCompleted ? (

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 12L10 17L19 7"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                    ) : (

                      <span>{index + 1}</span>

                    )}

                  </div>

                  {/* TASK CONTENT */}

                  <div className="experiment-task-content">

                    <p>{task.text}</p>

                    {isCompleted && (
                      <span className="experiment-status-text">
                        Completed
                      </span>
                    )}

                    {isActive && (
                      <span className="experiment-status-text">
                        In Progress
                      </span>
                    )}

                  </div>

                </div>
              )
            })}

          </div>

          {/* ==============================================
              COMPLETION MESSAGE
          ============================================== */}

          {tasks.length > 0 &&
            completedTasks === tasks.length && (

              <div className="experiment-task-success">
                All tasks completed!
              </div>

          )}

        </div>

      </aside>

    </div>
  )
}

export default ExperimentTaskSidebar