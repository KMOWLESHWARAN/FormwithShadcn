import React from 'react';
import { Card , CardContent, CardDescription, CardHeader, CardTitle, CardFooter} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
function Cards() {
  return (
    <div className='flex items-center justify-center h-screen'>
        <Card className="w-[280px]">
            <CardHeader>
                <CardTitle>Products Card</CardTitle>
                <CardDescription>Description : Latest Apple iPhone</CardDescription>
            </CardHeader>
            <CardContent>
                Tittle : iPhone 15<br/>
                Price : $999
            </CardContent>
            <CardFooter>
                <Button>Buy Now</Button>
            </CardFooter>
        </Card>
    </div>
  )
}
export default Cards
