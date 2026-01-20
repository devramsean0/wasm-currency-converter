use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn convert(value: f32, rate: f32) -> f32 {
    fortran_currency_converter::convert(value, rate)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = convert(2.0, 2.0);
        assert_eq!(result, 2.0);
    }
}
