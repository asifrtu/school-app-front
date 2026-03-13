import { Plus } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
type AddNewButtonProps = {
    href: string;
    tooltipText: string;
};

export default function AddNewButton({ href, tooltipText }: AddNewButtonProps) {
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link to={href}>
                        <Button variant="outline" size="icon">
                            <Plus />
                        </Button>
                    </Link>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{tooltipText}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}