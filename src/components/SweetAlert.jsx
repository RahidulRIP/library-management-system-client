import Swal from "sweetalert2";

const SweetAlert = (message, title, icon) => {

    Swal.fire({
        title: `${title}`,
        text: `${message}`,
        icon: `${icon}`,

    })
    return () => SweetAlert();
};

export default SweetAlert;