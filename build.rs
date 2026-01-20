extern crate cc;

fn main() {
    cc::Build::new()
        .compiler("gfortran")
        .file("src/converter.f90")
        .compile("libconverter.a");
}
