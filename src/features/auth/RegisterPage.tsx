export default function RegisterPage() {
  return (
    <main>
      <section>
        <h1>Selamat Datang</h1>

        <div>
          <div>
            <label>Nama</label>
            <input
              placeholder='Masukan Nama'
              type='text'
            />
          </div>
          <div>
            <label>Email</label>
            <input
              placeholder='Masukan Email'
              type='email'
            />
          </div>

          <div>
            <label>Password</label>
            <input
              placeholder='Masukan Password'
              type='password'
            />
          </div>
        </div>
      </section>
    </main>
  );
}
