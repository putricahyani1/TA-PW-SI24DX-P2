// buat state untuk input data kamar
const [nomor_kamar, setNomorKamar] = useState("");
const [tipe_kamar, setTipeKamar] = useState("");
const [harga, setHarga] = useState("");
const [stok, setStok] = useState("");
const [fasilitas, setFasilitas] = useState("");
const [status, setStatus] = useState("Tersedia");

// buat state untuk toast (notifikasi)
const [showToast, setShowToast] = useState(false);

// buat state untuk hasil response API
const [response, setResponse] = useState("");
const [success, setSuccess] = useState(false);