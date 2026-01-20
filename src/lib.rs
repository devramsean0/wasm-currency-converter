use std::ffi::c_float;

unsafe extern "C" {
    fn __wrapper_MOD_convert(input: &c_float, rate: &c_float) -> c_float;
}

pub fn convert(input: f32, rate: f32) -> f32 {
    let output = unsafe { __wrapper_MOD_convert(&(input as c_float), &(rate as c_float)) };
    return output as f32;
}
