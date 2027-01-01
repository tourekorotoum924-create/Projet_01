import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"
import ErrorBoundary from "./components/common/ErrorBoundary"
import NotFoundPage from "./components/common/NotFoundPage"
import PageLoader from "./components/common/PageLoader"
import Layout from "./components/layout/Layout"
import RequireAuth from "./features/auth/components/RequireAuth"
import { TUTORIAL_PAGES } from "./features/tutorials/routes"

// Chaque page est chargée à la demande : le bundle initial reste léger
const LoginPage = lazy(() => import("./features/auth/pages/LoginPage"))
const RegisterPage = lazy(() => import("./features/auth/pages/RegisterPage"))
const ForgotPasswordPage = lazy(() => import("./features/auth/pages/ForgotPasswordPage"))
const ResetPasswordPage = lazy(() => import("./features/auth/pages/ResetPasswordPage"))
const VerifyEmailPage = lazy(() => import("./features/auth/pages/VerifyEmailPage"))
const CoursesPage = lazy(() => import("./features/courses/pages/CoursesPage"))
const CourseDetailPage = lazy(() => import("./features/courses/pages/CourseDetailPage"))
const MyEnrollmentsPage = lazy(() => import("./features/enrollments/pages/MyEnrollmentsPage"))
const CourseAnalyticsPage = lazy(() => import("./features/studio/pages/CourseAnalyticsPage"))
const LessonPage = lazy(() => import("./features/lessons/pages/LessonPage"))
const QuizPage = lazy(() => import("./features/quizzes/pages/QuizPage"))
const CertificatesPage = lazy(() => import("./features/certificates/pages/CertificatesPage"))
const CertificatePrintPage = lazy(() => import("./features/certificates/pages/CertificatePrintPage"))
const VerifyCertificatePage = lazy(() => import("./features/certificates/pages/VerifyCertificatePage"))
const ProgressPage = lazy(() => import("./features/gamification/pages/ProgressPage"))
const PaymentsPage = lazy(() => import("./features/payments/pages/PaymentsPage"))
const HomePage = lazy(() => import("./features/site/pages/HomePage"))
const AboutPage = lazy(() => import("./features/site/pages/AboutPage"))
const BlogPage = lazy(() => import("./features/site/pages/BlogPage"))
const BlogPostPage = lazy(() => import("./features/site/pages/BlogPostPage"))
const ContactPage = lazy(() => import("./features/site/pages/ContactPage"))
const PricingPage = lazy(() => import("./features/site/pages/PricingPage"))
const AdminSitePage = lazy(() => import("./features/site/pages/AdminSitePage"))
const AdminPaymentsPage = lazy(() => import("./features/payments/pages/AdminPaymentsPage"))
const UsersPage = lazy(() => import("./features/users/pages/UsersPage"))
const StudioPage = lazy(() => import("./features/studio/pages/StudioPage"))
const CourseEditorPage = lazy(() => import("./features/studio/pages/CourseEditorPage"))
const QuizEditorPage = lazy(() => import("./features/studio/pages/QuizEditorPage"))
const QuizDraftsPage = lazy(() => import("./features/drafts/pages/QuizDraftsPage"))
const TutorialsPage = lazy(() => import("./features/tutorials/pages/TutorialsPage"))
const BacListPage = lazy(() => import("./features/bac/pages/BacListPage"))
const BacSubjectPage = lazy(() => import("./features/bac/pages/BacSubjectPage"))
const BacPrintPage = lazy(() => import("./features/bac/pages/BacPrintPage"))
const SecurityPage = lazy(() => import("./features/auth/pages/SecurityPage"))
const MyClassroomsPage = lazy(() => import("./features/classrooms/pages/MyClassroomsPage"))
const ClassroomsPage = lazy(() => import("./features/classrooms/pages/ClassroomsPage"))
const ClassroomDashboardPage = lazy(() => import("./features/classrooms/pages/ClassroomDashboardPage"))
const RemediationPage = lazy(() => import("./features/remediation/pages/RemediationPage"))
const RemediationChapterPage = lazy(() => import("./features/remediation/pages/RemediationChapterPage"))
const ParentsPage = lazy(() => import("./features/parents/pages/ParentsPage"))
const ParentLinkPage = lazy(() => import("./features/parents/pages/ParentLinkPage"))
const SimulatedCheckoutPage = lazy(() => import("./features/payments/pages/SimulatedCheckoutPage"))
const SchoolPage = lazy(() => import("./features/schools/pages/SchoolPage"))
const AdminSchoolsPage = lazy(() => import("./features/schools/pages/AdminSchoolsPage"))

const App = () => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Versions imprimables (sujet de bac, attestation) : sans menu ni en-tête */}
        <Route element={<RequireAuth />}>
          <Route path="sujets-bac/:subjectId/imprimer" element={<BacPrintPage />} />
          <Route path="certificates/:certificateId/imprimer" element={<CertificatePrintPage />} />
        </Route>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="tarifs" element={<PricingPage />} />

          {/* Public */}
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />
          <Route path="verify-email" element={<VerifyEmailPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:courseId" element={<CourseDetailPage />} />

          {/* Vérification d'une attestation (QR code), sans compte */}
          <Route path="verifier" element={<VerifyCertificatePage />} />
          <Route path="verifier/:number" element={<VerifyCertificatePage />} />

          {/* Liens reçus par SMS par les parents (sans compte) */}
          <Route path="p/o/:token" element={<ParentLinkPage action="confirm" />} />
          <Route path="p/s/:token" element={<ParentLinkPage action="stop" />} />

          {/* Connecté */}
          <Route element={<RequireAuth />}>
            <Route path="my-learning" element={<MyEnrollmentsPage />} />
            <Route path="courses/:courseId/lessons/:lessonId" element={<LessonPage />} />
            <Route path="courses/:courseId/quizzes/:quizId" element={<QuizPage />} />
            <Route path="certificates" element={<CertificatesPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="security" element={<SecurityPage />} />
            <Route path="classes" element={<MyClassroomsPage />} />
            <Route path="retravailler" element={<RemediationPage />} />
            <Route path="retravailler/:chapterId" element={<RemediationChapterPage />} />
            <Route path="parents" element={<ParentsPage />} />
            <Route path="paiement-test/:transactionId" element={<SimulatedCheckoutPage />} />
            {/* Tutoriels interactifs pas à pas (steppers d'arithmétique) */}
            <Route path="tutoriels" element={<TutorialsPage />} />
            {/* Banque de sujets de bac (payante) */}
            <Route path="sujets-bac" element={<BacListPage />} />
            <Route path="sujets-bac/:subjectId" element={<BacSubjectPage />} />
            {Object.entries(TUTORIAL_PAGES).map(([path, Page]) => (
              <Route key={path} path={`tutoriels/${path}`} element={<Page />} />
            ))}
          </Route>

          {/* Formateur et administrateur */}
          <Route element={<RequireAuth allowedRoles={["instructor", "admin"]} />}>
            <Route path="studio" element={<StudioPage />} />
            <Route path="studio/courses/:courseId" element={<CourseEditorPage />} />
            <Route path="studio/courses/:courseId/analytics" element={<CourseAnalyticsPage />} />
            <Route path="studio/courses/:courseId/quizzes/:quizId" element={<QuizEditorPage />} />
            <Route path="studio/courses/:courseId/quizzes/:quizId/brouillons" element={<QuizDraftsPage />} />
            <Route path="enseigner/classes" element={<ClassroomsPage />} />
            <Route path="enseigner/classes/:classroomId" element={<ClassroomDashboardPage />} />
            <Route path="ecole" element={<SchoolPage />} />
          </Route>

          {/* Administrateur */}
          <Route element={<RequireAuth allowedRoles={["admin"]} />}>
            <Route path="admin/users" element={<UsersPage />} />
            <Route path="admin/payments" element={<AdminPaymentsPage />} />
            <Route path="admin/site" element={<AdminSitePage />} />
            <Route path="admin/ecoles" element={<AdminSchoolsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  </ErrorBoundary>
)

export default App
