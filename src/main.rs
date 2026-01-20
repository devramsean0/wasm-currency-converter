extern crate libc;

unsafe extern "C" {
    fn __wrapper_MOD_convert(input: &libc::c_float, rate: &libc::c_float) -> libc::c_float;
}

fn main() {
    let input = 4.0;
    let rate = 0.4;
    let output = unsafe { __wrapper_MOD_convert(&input, &rate) };
    println!("{} * 2 = {}", input, output);
}
