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