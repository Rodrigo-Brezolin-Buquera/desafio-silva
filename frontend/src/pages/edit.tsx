import { ToastProvider } from "../contexts/toast-context";
import { EditsView } from "../sections/edit/edit-view";


export default function Page() {

  return (
    <>
        <ToastProvider>
          <EditsView/>
        </ToastProvider>
    </>
  );
}
