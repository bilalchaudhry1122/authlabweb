import { signIn } from "@/auth"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

function checkProvider(envVar, placeholder) {
  return !!envVar && envVar !== placeholder && envVar.trim() !== ""
}

export default async function SignIn() {
  const session = await auth()
  
  if (session) {
    redirect("/")
  }

  const hasGoogle = checkProvider(process.env.GOOGLE_CLIENT_ID, "your-google-client-id") &&
                    checkProvider(process.env.GOOGLE_CLIENT_SECRET, "your-google-client-secret")

  const hasGitHub = checkProvider(process.env.GITHUB_CLIENT_ID, "your-github-client-id") &&
                     checkProvider(process.env.GITHUB_CLIENT_SECRET, "your-github-client-secret")

  const hasFacebook = checkProvider(process.env.FACEBOOK_CLIENT_ID, "your-facebook-app-id") &&
                      checkProvider(process.env.FACEBOOK_CLIENT_SECRET, "your-facebook-app-secret")

  const hasAnyProvider = hasGoogle || hasGitHub || hasFacebook

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-4">
      <h1 className="text-3xl font-bold mb-8">Sign In</h1>
      
      {!hasAnyProvider && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-6 py-4 rounded-lg mb-6 max-w-md">
          <p className="font-bold mb-2">OAuth Providers Not Configured</p>
          <p className="text-sm mb-2">Please add your OAuth credentials to <code className="bg-yellow-200 px-2 py-1 rounded">.env.local</code></p>
          <p className="text-sm">See <code className="bg-yellow-200 px-2 py-1 rounded">.env.example</code> for reference.</p>
        </div>
      )}

      <div className="flex flex-col gap-4 w-full max-w-md">
        {hasGoogle && (
          <form
            action={async () => {
              "use server"
              await signIn("google")
            }}
          >
            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md w-full">
              Sign in with Google
            </button>
          </form>
        )}
        
        {hasGitHub && (
          <form
            action={async () => {
              "use server"
              await signIn("github")
            }}
          >
            <button type="submit" className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-md w-full">
              Sign in with GitHub
            </button>
          </form>
        )}
        
        {hasFacebook && (
          <form
            action={async () => {
              "use server"
              await signIn("facebook")
            }}
          >
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md w-full">
              Sign in with Facebook
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

