import { ToastProvider } from "../contexts/toast-context";
import { HomeView } from "../sections/home";


export default function Page() {

  return (
    <>
        <ToastProvider>
          <HomeView/>
        </ToastProvider>
    </>
  );
}
