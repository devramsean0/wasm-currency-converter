# Attempt 1 at the fortran
I copied most of this structure from my earlier attempt at something similar, anyway this is completely untested but maybe works?

```fortran
// src/converter.f90
module wrapper

    implicit none
    private
    public convert

contains

    function convert(input, rate)
        implicit none
        float :: input, rate, output

        output = input * rate
    end function

end module wrapper
```

This.. did not work with the following errors:
```
src/converter.f90:11:9:

   11 |         float :: input, rate, output
      |         1
Error: Unclassifiable statement at (1)
src/converter.f90:9:4:

    9 |     function convert(input, rate)
      |    1
Error: Function result ‘convert’ at (1) has no IMPLICIT type
src/converter.f90:9:26:

    9 |     function convert(input, rate)
      |                          1
Error: Symbol ‘input’ at (1) has no IMPLICIT type
src/converter.f90:9:32:

    9 |     function convert(input, rate)
      |                                1
Error: Symbol ‘rate’ at (1) has no IMPLICIT type
src/converter.f90:13:14:

   13 |         output = input * rate
      |              1
Error: Symbol ‘output’ at (1) has no IMPLICIT type
```

After reading the documentation, I discovered that uh i'm an idiot and both was I declaring my return value wrong, I was also using the wrong type (fortran calls floats reals)

```fortran
module wrapper

    implicit none
    private
    public convert

contains

    function convert(input, rate) result(output)
        implicit none
        real :: input, rate, output

        output = input * rate
    end function convert

end module wrapper
```
this compiled with `gfortran -c src/converter.f90`