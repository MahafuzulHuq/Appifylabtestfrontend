import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/router";

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loadingRequest, setLoadingRequest] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/feed");
    }
  }, [loading, user, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setError("");

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    try {
      setLoadingRequest(true);
      var res = await login(email, password);
      // if(res){
      //   tosar.messages.shaw('')

      // }
    } catch (err: any) { 
      const errorMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password.";
      setError(errorMsg);
    } finally {
      setLoadingRequest(false);
    }
  };

  return (
    <div className="_social_login_wrap">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
            <div className="_social_login_left">
              <div className="_social_login_left_image">
                <Image
                  src="/assets/images/login.png"
                  alt="Login"
                  priority
                  className="_left_img"
                  width={600}
                  height={500}
                />
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
            <div className="_social_login_content">
              <div className="_social_login_left_logo _mar_b28">
                <Image
                  src="/assets/images/logo.svg"
                  alt="Logo"
                  className="_left_logo"
                  width={150}
                  height={50}
                />
              </div>
              <p className="_social_login_content_para _mar_b8">Welcome back</p>
              <h4 className="_social_login_content_title _titl4 _mar_b50">
                Login to your account
              </h4>
              <button
                type="button"
                className="_social_login_content_btn _mar_b40"
                onClick={(e) => e.preventDefault()}
              >
                <Image
                  src="/assets/images/google.svg"
                  alt="Google"
                  className="_google_img"
                  width={20}
                  height={20}
                />
                <span>Or sign-in with google</span>
              </button>
              <div className="_social_login_content_bottom_txt _mar_b40">
                <span>Or</span>
              </div>

              <form onSubmit={handleLogin} className="_social_login_form">
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_login_form_input _mar_b14">
                      <label className="_social_login_label _mar_b8">
                        Email
                      </label>
                      <input
                        type="email"
                        className="form-control _social_login_input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email" // ✅ add this
                      />
                    </div>
                  </div>
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_login_form_input _mar_b14">
                      <label className="_social_login_label _mar_b8">
                        Password
                      </label>
                      <input
                        type="password"
                        className="form-control _social_login_input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password" // ✅ add this
                      />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                    <div className="form-check _social_login_form_check">
                      <input
                        className="form-check-input _social_login_form_check_input"
                        type="checkbox"
                        id="rememberMe"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <label
                        className="form-check-label _social_login_form_check_label"
                        htmlFor="rememberMe"
                      >
                        Remember me
                      </label>
                    </div>
                  </div>
                  <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                    <div className="_social_login_form_left">
                      <p className="_social_login_form_left_para">
                        Forgot password?
                      </p>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                    <div className="_social_login_form_btn _mar_t40 _mar_b60">
                      <button
                        type="submit"
                        className="_social_login_form_btn_link _btn1 w-100"
                        disabled={loadingRequest}
                      >
                        {loadingRequest ? "Logging in..." : "Login now"}
                      </button>
                    </div>
                    {error && (
                      <div className="alert alert-danger _mar_b20">{error}</div>
                    )}
                  </div>
                </div>
              </form>

              <div className="row">
                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                  <div className="_social_login_bottom_txt">
                    <p className="_social_login_bottom_txt_para">
                      Don't have an account?{" "}
                      <Link href="/registration">Create New Account</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
